import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  inject,
  signal,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs/operators';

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

  // toSignal() auto-subscribes to the Observable and unsubscribes on component destroy.
  // No ngOnInit, ngOnDestroy, or Subscription objects needed — Angular 21 pattern.
  private readonly loadedItems = toSignal(
    this.dataService.getProducts().pipe(
      map((items: Item[]): Item[] => items.map((item) => ({ ...item, isClicked: false }))),
    ),
    { initialValue: [] as Item[] },
  );

  // WritableSignal allows .update() for click state changes.
  // Populated from HTTP via effect() — the Angular 21 reactive sync pattern.
  readonly items = signal<Item[]>([]);

  readonly filter = signal('');

  readonly filteredItems = computed(() =>
    this.items().filter((x) =>
      x.name?.toLowerCase().includes(this.filter().toLowerCase()),
    ),
  );

  constructor() {
    // Sync loaded HTTP items into the writable signal using effect().
    // effect() tracks reactive dependencies and re-runs when loadedItems changes.
    effect(() => {
      const loaded = this.loadedItems();
      this.items.set(loaded);
    });
  }

  onClickedItem(no: number): void {
    this.items.update((items) =>
      items.map((item) => ({ ...item, isClicked: item.no === no })),
    );
  }
}

