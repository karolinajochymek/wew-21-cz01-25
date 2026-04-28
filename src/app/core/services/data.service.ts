import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

import { Item } from '../../models/item';

@Injectable({
  providedIn: 'root',
})
export class DataService {
  private readonly http = inject(HttpClient);

  // TODO: move to environment.ts when real backend is available
  private readonly dataUrl = '../assets/data.settings.json';

  getProducts(): Observable<Item[]> {
    return this.http.get<Item[]>(this.dataUrl);
  }

  getProductDetails(id: number): Observable<Item | undefined> {
    return this.getProducts().pipe(map((items) => items.find((i) => i.no === id)));
  }
}
