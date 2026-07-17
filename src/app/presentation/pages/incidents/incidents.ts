import { DatePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { OperationsStore } from '../../../application/stores/operations.store';
import { DeviceType } from '../../../domain/models/device.models';
import { IncidentSeverity, IncidentStatus } from '../../../domain/models/incident.models';
import { StatusBadge } from '../../shared/status-badge/status-badge';

interface IncidentFilterForm {
  query: FormControl<string>;
  severity: FormControl<IncidentSeverity | 'all'>;
  status: FormControl<IncidentStatus | 'all'>;
  deviceType: FormControl<DeviceType | 'all'>;
}

@Component({
  selector: 'app-incidents',
  standalone: true,
  imports: [ReactiveFormsModule, DatePipe, RouterLink, StatusBadge],
  templateUrl: './incidents.html',
  styleUrls: ['./incidents.scss', './incidents.cards.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class Incidents {
  readonly store = inject(OperationsStore);
  readonly deviceTypes: readonly DeviceType[] = ['UPS', 'Cooling Unit', 'PDU', 'Battery Cabinet', 'Generator', 'Environmental Sensor'];
  readonly filterForm = new FormGroup<IncidentFilterForm>({
    query: new FormControl('', { nonNullable: true }),
    severity: new FormControl('all', { nonNullable: true }),
    status: new FormControl('all', { nonNullable: true }),
    deviceType: new FormControl('all', { nonNullable: true })
  });

  constructor() {
    this.applyFilters();
    this.filterForm.valueChanges
      .pipe(takeUntilDestroyed())
      .subscribe(() => this.applyFilters());
  }

  clearFilters(): void {
    this.filterForm.reset({ query: '', severity: 'all', status: 'all', deviceType: 'all' });
  }

  filterByStatus(status: IncidentStatus | 'all'): void {
    this.filterForm.controls.status.setValue(status);
  }

  private applyFilters(): void {
    this.store.setFilters(this.filterForm.getRawValue());
  }
}
