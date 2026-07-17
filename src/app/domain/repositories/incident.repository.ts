import { Observable } from 'rxjs';
import { Incident } from '../models/incident.models';

export interface IncidentRepository {
  getAll(): Observable<readonly Incident[]>;
  update(incident: Incident): Observable<Incident>;
  reset(): Observable<readonly Incident[]>;
}
