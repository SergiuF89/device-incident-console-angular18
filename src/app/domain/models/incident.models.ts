import { DeviceType } from './device.models';

export type IncidentSeverity = 'info' | 'warning' | 'critical';
export type IncidentStatus = 'open' | 'acknowledged' | 'resolved';

export interface Incident {
  readonly id: string;
  readonly deviceId: string;
  readonly componentId: string | null;
  readonly title: string;
  readonly description: string;
  readonly severity: IncidentSeverity;
  readonly status: IncidentStatus;
  readonly deviceType: DeviceType;
  readonly createdAt: string;
  readonly acknowledgedAt: string | null;
  readonly resolvedAt: string | null;
}

export interface IncidentFilters {
  readonly query: string;
  readonly severity: IncidentSeverity | 'all';
  readonly status: IncidentStatus | 'all';
  readonly deviceType: DeviceType | 'all';
}
