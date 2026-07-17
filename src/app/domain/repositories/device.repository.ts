import { Observable } from 'rxjs';
import { Device } from '../models/device.models';

export interface DeviceRepository {
  getAll(): Observable<readonly Device[]>;
  getById(id: string): Observable<Device | undefined>;
}
