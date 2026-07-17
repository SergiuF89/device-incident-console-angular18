import { Injectable } from '@angular/core';
import { DeviceHealth } from '../models/device.models';
import { Incident } from '../models/incident.models';

@Injectable({ providedIn: 'root' })
export class DeviceHealthService {
  calculate(incidents: readonly Incident[], fallbackHealth: DeviceHealth): DeviceHealth {
    const activeIncidents = incidents.filter((incident) => incident.status !== 'resolved');
    if (activeIncidents.some((incident) => incident.severity === 'critical')) return 'critical';
    if (activeIncidents.some((incident) => incident.severity === 'warning')) return 'warning';
    if (fallbackHealth === 'offline') return 'offline';
    return 'healthy';
  }
}
