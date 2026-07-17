import { Injectable } from '@angular/core';
import { Observable, delay, of } from 'rxjs';
import { Device } from '../../domain/models/device.models';
import { DeviceRepository } from '../../domain/repositories/device.repository';
import { MOCK_DEVICES } from '../data/mock-data';

@Injectable()
export class LocalDeviceRepository implements DeviceRepository {
  getAll(): Observable<readonly Device[]> {
    return of(structuredClone(MOCK_DEVICES)).pipe(delay(180));
  }

  getById(id: string): Observable<Device | undefined> {
    return of(structuredClone(MOCK_DEVICES.find((device) => device.id === id))).pipe(delay(120));
  }
}
