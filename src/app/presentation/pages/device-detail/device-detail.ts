import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { OperationsStore } from '../../../application/stores/operations.store';
import { StatusBadge } from '../../shared/status-badge/status-badge';

@Component({
  selector: 'app-device-detail',
  standalone: true,
  imports: [DatePipe, RouterLink, StatusBadge],
  templateUrl: './device-detail.html',
  styleUrl: './device-detail.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class DeviceDetail {
  readonly id = input.required<string>();
  readonly store = inject(OperationsStore);
  readonly device = computed(() => this.store.getDevice(this.id()));
  readonly incidents = computed(() => this.store.getDeviceIncidents(this.id()));
}
