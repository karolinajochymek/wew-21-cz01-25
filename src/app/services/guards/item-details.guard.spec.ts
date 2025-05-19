import { TestBed } from '@angular/core/testing';
import { CanActivateFn } from '@angular/router';

import { itemDetailsGuard } from './item-details.guard';

describe('itemDetailsGuard', () => {
  const executeGuard: CanActivateFn = (...guardParameters) => 
      TestBed.runInInjectionContext(() => itemDetailsGuard(...guardParameters));

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(executeGuard).toBeTruthy();
  });
});
