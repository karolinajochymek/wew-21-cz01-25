import { Routes } from '@angular/router';
import { itemDetailsGuard } from './core/guards/item-details.guard';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./features/main-page/main-page.component').then(
        (m) => m.MainPageComponent,
      ),
  },
  {
    path: 'items',
    loadComponent: () =>
      import('./features/items/items-list/items-list.component').then(
        (m) => m.ItemsListComponent,
      ),
  },
  {
    path: 'items/:id',
    canActivate: [itemDetailsGuard],
    loadComponent: () =>
      import('./features/items/item-details/item-details.component').then(
        (m) => m.ItemDetailsComponent,
      ),
  },
  {
    path: 'life-cycle-hooks-example',
    loadComponent: () =>
      import(
        './features/life-cycle-hooks/parent/parent.component'
      ).then((m) => m.ParentComponent),
  },
  { path: '**', redirectTo: '', pathMatch: 'full' },
];
