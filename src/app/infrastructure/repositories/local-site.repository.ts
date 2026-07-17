import { Injectable } from '@angular/core';
import { Observable, delay, of } from 'rxjs';
import { Site } from '../../domain/models/site.models';
import { SiteRepository } from '../../domain/repositories/site.repository';
import { MOCK_SITES } from '../data/mock-data';

@Injectable()
export class LocalSiteRepository implements SiteRepository {
  getAll(): Observable<readonly Site[]> {
    return of(structuredClone(MOCK_SITES)).pipe(delay(160));
  }

  getById(id: string): Observable<Site | undefined> {
    return of(structuredClone(MOCK_SITES.find((site) => site.id === id))).pipe(delay(100));
  }
}
