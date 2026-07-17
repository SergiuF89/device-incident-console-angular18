import { Device } from '../../domain/models/device.models';
import { Incident } from '../../domain/models/incident.models';
import { Site } from '../../domain/models/site.models';

export const MOCK_SITES: readonly Site[] = [
  { id: 'site-cluj', name: 'Cluj Data Center', city: 'Cluj-Napoca', country: 'Romania' },
  { id: 'site-milan', name: 'Milan Edge Facility', city: 'Milan', country: 'Italy' },
  { id: 'site-frankfurt', name: 'Frankfurt Core Campus', city: 'Frankfurt', country: 'Germany' }
];

export const MOCK_DEVICES: readonly Device[] = [
  {
    id: 'device-ups-01', name: 'UPS-CLU-001', serialNumber: 'UPS9X-240031', type: 'UPS', siteId: 'site-cluj', health: 'healthy', lastCommunicationAt: '2026-07-17T08:43:00.000Z',
    components: [
      { id: 'component-battery-01', deviceId: 'device-ups-01', name: 'Battery String A', type: 'Battery Module', health: 'critical', lastReading: 'Capacity 31%' },
      { id: 'component-fan-01', deviceId: 'device-ups-01', name: 'Cooling Fan 1', type: 'Fan Module', health: 'warning', lastReading: '980 RPM' },
      { id: 'component-input-01', deviceId: 'device-ups-01', name: 'Input Voltage Sensor', type: 'Sensor', health: 'normal', lastReading: '229 V' }
    ]
  },
  {
    id: 'device-cooling-01', name: 'CRAC-MIL-004', serialNumber: 'CRAC-884210', type: 'Cooling Unit', siteId: 'site-milan', health: 'healthy', lastCommunicationAt: '2026-07-17T08:41:00.000Z',
    components: [
      { id: 'component-compressor-01', deviceId: 'device-cooling-01', name: 'Compressor A', type: 'Compressor', health: 'warning', lastReading: 'Discharge pressure 23 bar' },
      { id: 'component-temp-01', deviceId: 'device-cooling-01', name: 'Supply Air Sensor', type: 'Temperature Sensor', health: 'normal', lastReading: '19.8 °C' }
    ]
  },
  {
    id: 'device-pdu-01', name: 'PDU-FRA-012', serialNumber: 'PDU7M-001924', type: 'PDU', siteId: 'site-frankfurt', health: 'healthy', lastCommunicationAt: '2026-07-17T08:44:00.000Z',
    components: [
      { id: 'component-breaker-01', deviceId: 'device-pdu-01', name: 'Branch Circuit 7', type: 'Circuit Breaker', health: 'critical', lastReading: 'Load 96%' },
      { id: 'component-meter-01', deviceId: 'device-pdu-01', name: 'Power Meter', type: 'Meter', health: 'normal', lastReading: '38.4 kW' }
    ]
  },
  {
    id: 'device-generator-01', name: 'GEN-CLU-002', serialNumber: 'GEN-560012', type: 'Generator', siteId: 'site-cluj', health: 'healthy', lastCommunicationAt: '2026-07-17T08:38:00.000Z',
    components: [
      { id: 'component-fuel-01', deviceId: 'device-generator-01', name: 'Fuel Level Sensor', type: 'Sensor', health: 'warning', lastReading: 'Fuel 18%' },
      { id: 'component-starter-01', deviceId: 'device-generator-01', name: 'Starter Battery', type: 'Battery', health: 'normal', lastReading: '13.2 V' }
    ]
  },
  {
    id: 'device-sensor-01', name: 'ENV-MIL-019', serialNumber: 'ENV-002819', type: 'Environmental Sensor', siteId: 'site-milan', health: 'offline', lastCommunicationAt: '2026-07-17T05:12:00.000Z',
    components: [
      { id: 'component-humidity-01', deviceId: 'device-sensor-01', name: 'Humidity Probe', type: 'Humidity Sensor', health: 'offline', lastReading: 'No data' },
      { id: 'component-network-01', deviceId: 'device-sensor-01', name: 'Network Interface', type: 'Network Card', health: 'offline', lastReading: 'Disconnected' }
    ]
  },
  {
    id: 'device-battery-01', name: 'BAT-FRA-003', serialNumber: 'BAT-421901', type: 'Battery Cabinet', siteId: 'site-frankfurt', health: 'healthy', lastCommunicationAt: '2026-07-17T08:40:00.000Z',
    components: [
      { id: 'component-string-01', deviceId: 'device-battery-01', name: 'Battery String 1', type: 'Battery String', health: 'normal', lastReading: 'State of health 94%' },
      { id: 'component-string-02', deviceId: 'device-battery-01', name: 'Battery String 2', type: 'Battery String', health: 'normal', lastReading: 'State of health 92%' }
    ]
  }
];

export const MOCK_INCIDENTS: readonly Incident[] = [
  { id: 'incident-001', deviceId: 'device-ups-01', componentId: 'component-battery-01', title: 'Battery capacity critically low', description: 'Battery String A capacity dropped below the configured 35 percent threshold.', severity: 'critical', status: 'open', deviceType: 'UPS', createdAt: '2026-07-17T07:48:00.000Z', acknowledgedAt: null, resolvedAt: null },
  { id: 'incident-002', deviceId: 'device-ups-01', componentId: 'component-fan-01', title: 'Cooling fan speed degraded', description: 'Cooling Fan 1 is operating below the expected speed range.', severity: 'warning', status: 'acknowledged', deviceType: 'UPS', createdAt: '2026-07-17T06:31:00.000Z', acknowledgedAt: '2026-07-17T06:44:00.000Z', resolvedAt: null },
  { id: 'incident-003', deviceId: 'device-cooling-01', componentId: 'component-compressor-01', title: 'High compressor discharge pressure', description: 'Compressor A pressure exceeded the recommended operating range.', severity: 'warning', status: 'open', deviceType: 'Cooling Unit', createdAt: '2026-07-17T05:56:00.000Z', acknowledgedAt: null, resolvedAt: null },
  { id: 'incident-004', deviceId: 'device-pdu-01', componentId: 'component-breaker-01', title: 'Branch circuit overload risk', description: 'Branch Circuit 7 sustained a load above 95 percent for more than ten minutes.', severity: 'critical', status: 'open', deviceType: 'PDU', createdAt: '2026-07-17T04:17:00.000Z', acknowledgedAt: null, resolvedAt: null },
  { id: 'incident-005', deviceId: 'device-generator-01', componentId: 'component-fuel-01', title: 'Generator fuel level low', description: 'Estimated generator runtime is below the site resilience target.', severity: 'warning', status: 'acknowledged', deviceType: 'Generator', createdAt: '2026-07-16T21:22:00.000Z', acknowledgedAt: '2026-07-16T21:40:00.000Z', resolvedAt: null },
  { id: 'incident-006', deviceId: 'device-sensor-01', componentId: 'component-network-01', title: 'Device communication lost', description: 'The environmental sensor has not reported data for more than three hours.', severity: 'critical', status: 'open', deviceType: 'Environmental Sensor', createdAt: '2026-07-17T05:15:00.000Z', acknowledgedAt: null, resolvedAt: null },
  { id: 'incident-007', deviceId: 'device-battery-01', componentId: 'component-string-02', title: 'Battery resistance variance detected', description: 'Cell resistance variance exceeded the advisory threshold.', severity: 'info', status: 'resolved', deviceType: 'Battery Cabinet', createdAt: '2026-07-15T12:12:00.000Z', acknowledgedAt: '2026-07-15T12:28:00.000Z', resolvedAt: '2026-07-15T15:10:00.000Z' },
  { id: 'incident-008', deviceId: 'device-cooling-01', componentId: 'component-temp-01', title: 'Supply air temperature restored', description: 'Supply air temperature returned to the configured operating range.', severity: 'info', status: 'resolved', deviceType: 'Cooling Unit', createdAt: '2026-07-14T09:20:00.000Z', acknowledgedAt: '2026-07-14T09:28:00.000Z', resolvedAt: '2026-07-14T10:03:00.000Z' }
];
