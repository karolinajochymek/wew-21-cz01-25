import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  signal,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { toSignal } from '@angular/core/rxjs-interop';

import { DataService } from '../../../core/services/data.service';
import { Item } from '../../../models/item';
import { ItemComponent } from '../item/item.component';

@Component({
  selector: 'app-items-list',
  templateUrl: './items-list.component.html',
  styleUrl: './items-list.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [FormsModule, ItemComponent],
})
export class ItemsListComponent {
  private readonly dataService = inject(DataService);

  // toSignal() auto-subscribes to the Observable and unsubscribes on component destroy
  // No ngOnInit, ngOnDestroy, or Subscription objects needed — Angular 21 pattern
  readonly items = toSignal<Item[]>(this.dataService.getProducts(), {
    initialValue: [] as Item[],
  });

  readonly filter = signal('');

  readonly filteredItems = computed(() =>
    this.items().filter((x) =>
      x.name?.toLowerCase().includes(this.filter().toLowerCase()),
    ),
  );

  onClickedItem(no: number): void {
    this.items.update((items) =>
      items.map((item) => ({ ...item, isClicked: item.no === no })),
    );
  }
}
