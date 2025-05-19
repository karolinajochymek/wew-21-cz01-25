import { CanActivateFn, Router } from '@angular/router';

export const itemDetailsGuard: CanActivateFn = (route, state) => {
  if (!isNaN(Number(route.params['id']))) { // walidacja parametru rootingu pozwala uniknąć błedu aplikacji wynikającego z niespodziewanych parametrów przekazywanych do aplikacji
    return true;
  }

  return false; 
  // w przypadku gdyby np ktoś zedytował parametr recznie w przeglądarce
  // aktywacja routingu = poprawne wyswietlenie komponentu, którey był zadeklarowany jako kontener wylistowanego routa
};
