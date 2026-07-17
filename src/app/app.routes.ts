import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'dashboard',
    loadComponent: () => import('./presentation/pages/dashboard/dashboard')
      .then((module) => module.Dashboard)
  },
  {
    path: 'incidents/:id',
    loadComponent: () => import('./presentation/pages/incident-detail/incident-detail')
      .then((module) => module.IncidentDetail)
  },
  {
    path: 'incidents',
    loadComponent: () => import('./presentation/pages/incidents/incidents')
      .then((module) => module.Incidents)
  },
  {
    path: 'devices',
    loadComponent: () => import('./presentation/pages/devices/devices')
      .then((module) => module.Devices)
  },
  {
    path: 'devices/:id',
    loadComponent: () => import('./presentation/pages/device-detail/device-detail')
      .then((module) => module.DeviceDetail)
  },
  { path: '', pathMatch: 'full', redirectTo: 'dashboard' },
  { path: '**', redirectTo: 'dashboard' }
];
