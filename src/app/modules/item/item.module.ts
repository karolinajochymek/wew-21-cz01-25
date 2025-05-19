import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SharedModule } from '../shared/shared.module';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { ItemsListComponent } from './items-list/items-list.component';
import { ItemDetailsComponent } from './item-details/item-details.component';
import { itemDetailsGuard } from '../../services/guards/item-details.guard';
import { ItemComponent } from './items-list/item/item.component';



@NgModule({
  declarations: [
    ItemsListComponent,
    ItemComponent,
    ItemDetailsComponent,
  ],
  imports: [
    SharedModule,
    CommonModule,
    FormsModule,
    RouterModule.forChild([
      { path: 'items', component: ItemsListComponent },
      { path: 'items/:id', canActivate: [ itemDetailsGuard ], component: ItemDetailsComponent }]) // guard pozwalajacy na restrykcje dostepu do podstrony 
      // na bazie wyniku funkcji canActivate (patrz na implementacje guarda) - w tym przypadku routing do strony szczegółów nie zostanie wykonany jesli parametr
      // :id nie będzie cyfrą
  ]
})
export class ItemModule { }
