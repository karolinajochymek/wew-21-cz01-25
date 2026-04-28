import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';

// Functional guard — Angular 21 pattern; no class-based guard needed
export const itemDetailsGuard: CanActivateFn = (route) => {
  if (!isNaN(Number(route.params['id'])) && Number(route.params['id']) > 0) {
    return true;
  }
  // Redirect to /items list on invalid id — better UX than returning false
  return inject(Router).createUrlTree(['/items']);
};
