import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DataService } from '../../../core/services/data.service';
import { ItemsListComponent } from '../../items/items-list/items-list.component';
import { ParentComponent } from './parent.component';

describe('ParentComponent', () => {
  let fixture: ComponentFixture<ParentComponent>;
  let component: ParentComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ParentComponent],
      providers: [
        {
          provide: DataService,
          useValue: { getProducts: () => [] },
        },
      ],
    })
      .overrideComponent(ParentComponent, {
        set: { imports: [ItemsListComponent] },
      })
      .compileComponents();

    fixture = TestBed.createComponent(ParentComponent);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize typedWord signal with default value', () => {
    expect(component.typedWord()).toBe('initial');
  });
});
