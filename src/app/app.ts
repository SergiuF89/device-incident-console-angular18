import { ChangeDetectionStrategy, Component, inject, OnInit } from '@angular/core';
import { OperationsStore } from './application/stores/operations.store';
import { AppShell } from './presentation/layout/app-shell/app-shell';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [AppShell],
  template: '<app-shell />',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class App implements OnInit {
  private readonly store = inject(OperationsStore);

  ngOnInit(): void {
    void this.store.load();
  }
}
