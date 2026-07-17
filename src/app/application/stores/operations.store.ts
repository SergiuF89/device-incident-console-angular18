import { computed, inject, Injectable, signal } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { Device, DeviceHealth } from '../../domain/models/device.models';
import { Incident, IncidentFilters } from '../../domain/models/incident.models';
import { Site } from '../../domain/models/site.models';
import { DeviceHealthService } from '../../domain/services/device-health.service';
import { DEVICE_REPOSITORY, INCIDENT_REPOSITORY, SITE_REPOSITORY } from '../tokens/repository.tokens';

export interface DeviceView extends Device {
  readonly siteName: string;
  readonly activeIncidentCount: number;
  readonly calculatedHealth: DeviceHealth;
}

export interface IncidentView extends Incident {
  readonly deviceName: string;
  readonly siteName: string;
  readonly componentName: string | null;
}

@Injectable({ providedIn: 'root' })
export class OperationsStore {
  private readonly deviceRepository = inject(DEVICE_REPOSITORY);
  private readonly incidentRepository = inject(INCIDENT_REPOSITORY);
  private readonly siteRepository = inject(SITE_REPOSITORY);
  private readonly deviceHealthService = inject(DeviceHealthService);

  private readonly deviceState = signal<readonly Device[]>([]);
  private readonly incidentState = signal<readonly Incident[]>([]);
  private readonly siteState = signal<readonly Site[]>([]);

  readonly loading = signal(false);
  readonly error = signal<string | null>(null);
  readonly filters = signal<IncidentFilters>({ query: '', severity: 'all', status: 'all', deviceType: 'all' });

  readonly sites = this.siteState.asReadonly();
  readonly incidents = this.incidentState.asReadonly();

  readonly deviceViews = computed<readonly DeviceView[]>(() => {
    const sites = this.siteState();
    const incidents = this.incidentState();
    return this.deviceState().map((device) => {
      const deviceIncidents = incidents.filter((incident) => incident.deviceId === device.id);
      return {
        ...device,
        siteName: sites.find((site) => site.id === device.siteId)?.name ?? 'Unknown site',
        activeIncidentCount: deviceIncidents.filter((incident) => incident.status !== 'resolved').length,
        calculatedHealth: this.deviceHealthService.calculate(deviceIncidents, device.health)
      };
    });
  });

  readonly incidentViews = computed<readonly IncidentView[]>(() => {
    const devices = this.deviceState();
    const sites = this.siteState();
    return this.incidentState().map((incident) => {
      const device = devices.find((item) => item.id === incident.deviceId);
      const site = sites.find((item) => item.id === device?.siteId);
      const component = device?.components.find((item) => item.id === incident.componentId);
      return {
        ...incident,
        deviceName: device?.name ?? 'Unknown device',
        siteName: site?.name ?? 'Unknown site',
        componentName: component?.name ?? null
      };
    });
  });

  readonly filteredIncidents = computed(() => {
    const filters = this.filters();
    const query = filters.query.trim().toLowerCase();
    return this.incidentViews()
      .filter((incident) => !query || this.matchesSearch(incident, query))
      .filter((incident) => filters.severity === 'all' || incident.severity === filters.severity)
      .filter((incident) => filters.status === 'all' || incident.status === filters.status)
      .filter((incident) => filters.deviceType === 'all' || incident.deviceType === filters.deviceType)
      .sort((left, right) => Date.parse(right.createdAt) - Date.parse(left.createdAt));
  });

  readonly metrics = computed(() => {
    const devices = this.deviceViews();
    const incidents = this.incidentState();
    return {
      totalDevices: devices.length,
      healthyDevices: devices.filter((device) => device.calculatedHealth === 'healthy').length,
      warningDevices: devices.filter((device) => device.calculatedHealth === 'warning').length,
      criticalDevices: devices.filter((device) => device.calculatedHealth === 'critical').length,
      offlineDevices: devices.filter((device) => device.calculatedHealth === 'offline').length,
      totalIncidents: incidents.length,
      openIncidents: incidents.filter((incident) => incident.status === 'open').length,
      acknowledgedIncidents: incidents.filter((incident) => incident.status === 'acknowledged').length,
      resolvedIncidents: incidents.filter((incident) => incident.status === 'resolved').length
    };
  });

  readonly severityDistribution = computed(() => ({
    critical: this.incidentState().filter((incident) => incident.status !== 'resolved' && incident.severity === 'critical').length,
    warning: this.incidentState().filter((incident) => incident.status !== 'resolved' && incident.severity === 'warning').length,
    info: this.incidentState().filter((incident) => incident.status !== 'resolved' && incident.severity === 'info').length
  }));

  async load(): Promise<void> {
    this.loading.set(true);
    this.error.set(null);
    try {
      const [devices, incidents, sites] = await Promise.all([
        firstValueFrom(this.deviceRepository.getAll()),
        firstValueFrom(this.incidentRepository.getAll()),
        firstValueFrom(this.siteRepository.getAll())
      ]);
      this.deviceState.set(devices);
      this.incidentState.set(incidents);
      this.siteState.set(sites);
    } catch {
      this.error.set('Operational data could not be loaded.');
    } finally {
      this.loading.set(false);
    }
  }

  setFilters(filters: IncidentFilters): void {
    this.filters.set(filters);
  }

  async acknowledge(id: string): Promise<void> {
    const incident = this.incidentState().find((item) => item.id === id);
    if (!incident || incident.status !== 'open') return;
    await this.persist({ ...incident, status: 'acknowledged', acknowledgedAt: new Date().toISOString() });
  }

  async resolve(id: string): Promise<void> {
    const incident = this.incidentState().find((item) => item.id === id);
    if (!incident || incident.status === 'resolved') return;
    await this.persist({ ...incident, status: 'resolved', resolvedAt: new Date().toISOString() });
  }

  async reopen(id: string): Promise<void> {
    const incident = this.incidentState().find((item) => item.id === id);
    if (!incident || incident.status !== 'resolved') return;
    await this.persist({ ...incident, status: 'open', acknowledgedAt: null, resolvedAt: null });
  }

  async reset(): Promise<void> {
    this.loading.set(true);
    try {
      this.incidentState.set(await firstValueFrom(this.incidentRepository.reset()));
    } finally {
      this.loading.set(false);
    }
  }

  getDevice(id: string): DeviceView | undefined {
    return this.deviceViews().find((device) => device.id === id);
  }

  getDeviceIncidents(id: string): readonly IncidentView[] {
    return this.incidentViews()
      .filter((incident) => incident.deviceId === id)
      .sort((left, right) => Date.parse(right.createdAt) - Date.parse(left.createdAt));
  }

  getIncident(id: string): IncidentView | undefined {
    return this.incidentViews().find((incident) => incident.id === id);
  }

  private matchesSearch(incident: IncidentView, query: string): boolean {
    return [incident.title, incident.description, incident.deviceName, incident.siteName]
      .some((value) => value.toLowerCase().includes(query));
  }

  private async persist(incident: Incident): Promise<void> {
    const updated = await firstValueFrom(this.incidentRepository.update(incident));
    this.incidentState.update((items) =>
      items.map((item) => item.id === updated.id ? updated : item)
    );
  }
}
