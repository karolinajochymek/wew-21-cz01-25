import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

import { ItemsListComponent } from '../items/items-list/items-list.component';

@Component({
  selector: 'app-main-page',
  templateUrl: './main-page.component.html',
  styleUrl: './main-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, ItemsListComponent],
})
export class MainPageComponent {
  readonly title = signal('Witamy na szkoleniu');

  changeTitle(): void {
    this.title.update((t) => t + '!');
  }
}
