import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';

import { Item } from '../../../models/item';
import { LowPricePipe } from '../../../shared/pipes/low-price.pipe';

@Component({
  selector: 'app-item',
  templateUrl: './item.component.html',
  styleUrl: './item.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CurrencyPipe, RouterLink, LowPricePipe],
})
export class ItemComponent {
  readonly item = input<Item>({});
  readonly clickedItem = output<number>();

  onClick(): void {
    if (this.item()?.no) {
      this.clickedItem.emit(this.item().no!);
    }
  }
}
