import { Injectable } from '@angular/core';
import { Observable, delay, of } from 'rxjs';
import { Incident } from '../../domain/models/incident.models';
import { IncidentRepository } from '../../domain/repositories/incident.repository';
import { MOCK_INCIDENTS } from '../data/mock-data';

@Injectable()
export class LocalIncidentRepository implements IncidentRepository {
  private readonly storageKey = 'device-incident-console.incidents';

  getAll(): Observable<readonly Incident[]> {
    return of(this.read()).pipe(delay(220));
  }

  update(incident: Incident): Observable<Incident> {
    const incidents = this.read().map((item) => item.id === incident.id ? incident : item);
    localStorage.setItem(this.storageKey, JSON.stringify(incidents));
    return of(structuredClone(incident)).pipe(delay(180));
  }

  reset(): Observable<readonly Incident[]> {
    localStorage.removeItem(this.storageKey);
    return of(structuredClone(MOCK_INCIDENTS)).pipe(delay(180));
  }

  private read(): readonly Incident[] {
    const value = localStorage.getItem(this.storageKey);
    if (!value) return structuredClone(MOCK_INCIDENTS);
    try {
      return JSON.parse(value) as readonly Incident[];
    } catch {
      localStorage.removeItem(this.storageKey);
      return structuredClone(MOCK_INCIDENTS);
    }
  }
}
