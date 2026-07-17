import { InjectionToken } from '@angular/core';
import { DeviceRepository } from '../../domain/repositories/device.repository';
import { IncidentRepository } from '../../domain/repositories/incident.repository';
import { SiteRepository } from '../../domain/repositories/site.repository';

export const DEVICE_REPOSITORY = new InjectionToken<DeviceRepository>('DEVICE_REPOSITORY');
export const INCIDENT_REPOSITORY = new InjectionToken<IncidentRepository>('INCIDENT_REPOSITORY');
export const SITE_REPOSITORY = new InjectionToken<SiteRepository>('SITE_REPOSITORY');
