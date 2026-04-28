import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting, HttpTestingController } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';

import { Item } from '../../../models/item';
import { ItemsListComponent } from './items-list.component';

const mockItems: Item[] = [
  { no: 1, name: 'One', quantity: 2, price: 25.34 },
  { no: 2, name: 'Two', quantity: 4, price: 26.00 },
  { no: 3, name: 'Three', quantity: 6, price: 5.12 },
];

describe('ItemsListComponent', () => {
  let fixture: ComponentFixture<ItemsListComponent>;
  let component: ItemsListComponent;
  let httpMock: HttpTestingController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ItemsListComponent],
      providers: [
        provideRouter([]),
        provideHttpClient(),
        provideHttpClientTesting(),
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(ItemsListComponent);
    component = fixture.componentInstance;
    httpMock = TestBed.inject(HttpTestingController);
    fixture.detectChanges();
    httpMock.expectOne('../assets/data.settings.json').flush(mockItems);
    fixture.detectChanges();
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should display all items when filter is empty', () => {
    expect(component.filteredItems()).toHaveLength(3);
  });

  it('should filter items by name case-insensitively', () => {
    component.filter.set('tw');
    expect(component.filteredItems()).toHaveLength(1);
    expect(component.filteredItems()[0].name).toBe('Two');
  });

  it('should mark only the clicked item as isClicked', () => {
    component.onClickedItem(2);
    const clicked = component.items().filter((i) => i.isClicked);
    expect(clicked).toHaveLength(1);
    expect(clicked[0].no).toBe(2);
  });
});
