import { DatePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { OperationsStore } from '../../../application/stores/operations.store';
import { StatusBadge } from '../../shared/status-badge/status-badge';

@Component({
  selector: 'app-incident-detail',
  standalone: true,
  imports: [DatePipe, RouterLink, StatusBadge],
  templateUrl: './incident-detail.html',
  styleUrl: './incident-detail.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class IncidentDetail {
  readonly id = input.required<string>();
  readonly store = inject(OperationsStore);
  readonly incident = computed(() => this.store.getIncident(this.id()));
}
