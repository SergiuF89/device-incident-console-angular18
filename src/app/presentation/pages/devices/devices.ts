import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { OperationsStore } from '../../../application/stores/operations.store';
import { DeviceHealth } from '../../../domain/models/device.models';
import { StatusBadge } from '../../shared/status-badge/status-badge';

@Component({
  selector: 'app-devices',
  standalone: true,
  imports: [RouterLink, DatePipe, StatusBadge],
  templateUrl: './devices.html',
  styleUrl: './devices.list.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class Devices {
  readonly store = inject(OperationsStore);
  readonly health = input<DeviceHealth | 'all' | undefined>('all');
  readonly devices = computed(() => {
    const health = this.health() ?? 'all';
    return this.store.deviceViews().filter((device) => health === 'all' || device.calculatedHealth === health);
  });

  readonly activeHealth = computed(() => this.health() ?? 'all');
}
