import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DatePipe } from '@angular/common';
import { OperationsStore } from '../../../application/stores/operations.store';
import { StatusBadge } from '../../shared/status-badge/status-badge';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [RouterLink, DatePipe, StatusBadge],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.scss', './dashboard.incident-list.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class Dashboard {
  readonly store = inject(OperationsStore);
}
