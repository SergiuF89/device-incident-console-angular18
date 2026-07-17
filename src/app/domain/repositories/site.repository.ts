import { Observable } from 'rxjs';
import { Site } from '../models/site.models';

export interface SiteRepository {
  getAll(): Observable<readonly Site[]>;
  getById(id: string): Observable<Site | undefined>;
}
