import {
  ChangeDetectionStrategy,
  Component,
  inject,
} from '@angular/core';
import { CurrencyPipe, NgOptimizedImage } from '@angular/common';
import { ActivatedRoute, Params, Router, RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { map, switchMap } from 'rxjs/operators';

import { DataService } from '../../../core/services/data.service';

@Component({
  selector: 'app-item-details',
  templateUrl: './item-details.component.html',
  styleUrl: './item-details.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CurrencyPipe, NgOptimizedImage, RouterLink],
})
export class ItemDetailsComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly dataService = inject(DataService);
  private readonly router = inject(Router);

  // toSignal() replaces two Subscription objects + ngOnInit + ngOnDestroy
  // route.params is an Observable; switchMap chains to HTTP call
  readonly item = toSignal(
    this.route.params.pipe(
      map((params: Params) => Number(params['id'])),
      switchMap((id: number) => this.dataService.getProductDetails(id)),
    ),
    { initialValue: undefined },
  );

  onBack(): void {
    this.router.navigate(['/items']);
  }
}
