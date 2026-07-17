import { ApplicationConfig } from '@angular/core';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { routes } from './app.routes';
import {
  DEVICE_REPOSITORY,
  INCIDENT_REPOSITORY,
  SITE_REPOSITORY
} from './application/tokens/repository.tokens';
import { LocalDeviceRepository } from './infrastructure/repositories/local-device.repository';
import { LocalIncidentRepository } from './infrastructure/repositories/local-incident.repository';
import { LocalSiteRepository } from './infrastructure/repositories/local-site.repository';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes, withComponentInputBinding()),
    { provide: DEVICE_REPOSITORY, useClass: LocalDeviceRepository },
    { provide: INCIDENT_REPOSITORY, useClass: LocalIncidentRepository },
    { provide: SITE_REPOSITORY, useClass: LocalSiteRepository }
  ]
};
