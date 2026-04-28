import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { ItemComponent } from './item.component';
import { Item } from '../../../models/item';

describe('ItemComponent', () => {
  let fixture: ComponentFixture<ItemComponent>;
  let component: ItemComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ItemComponent],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(ItemComponent);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should emit clickedItem with item.no when onClick() is called with a valid item', () => {
    const item: Item = { no: 1, name: 'Test', price: 10, quantity: 3 };
    fixture.componentRef.setInput('item', item);
    let emitted: number | undefined;
    component.clickedItem.subscribe((no: number) => (emitted = no));
    component.onClick();
    expect(emitted).toBe(1);
  });

  it('should not emit when item has no no property', () => {
    fixture.componentRef.setInput('item', {});
    let emitted: number | undefined;
    component.clickedItem.subscribe((no: number) => (emitted = no));
    component.onClick();
    expect(emitted).toBeUndefined();
  });
});
