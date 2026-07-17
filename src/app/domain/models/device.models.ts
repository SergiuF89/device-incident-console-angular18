export type DeviceType = 'UPS' | 'Cooling Unit' | 'PDU' | 'Battery Cabinet' | 'Generator' | 'Environmental Sensor';
export type DeviceHealth = 'healthy' | 'warning' | 'critical' | 'offline';
export type ComponentHealth = 'normal' | 'warning' | 'critical' | 'offline';

export interface HardwareComponent {
  readonly id: string;
  readonly deviceId: string;
  readonly name: string;
  readonly type: string;
  readonly health: ComponentHealth;
  readonly lastReading: string;
}

export interface Device {
  readonly id: string;
  readonly name: string;
  readonly serialNumber: string;
  readonly type: DeviceType;
  readonly siteId: string;
  readonly health: DeviceHealth;
  readonly lastCommunicationAt: string;
  readonly components: readonly HardwareComponent[];
}
