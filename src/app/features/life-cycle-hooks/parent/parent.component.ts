import {
  AfterContentChecked,
  AfterContentInit,
  AfterViewChecked,
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  DoCheck,
  OnChanges,
  OnDestroy,
  OnInit,
  signal,
} from '@angular/core';
import { FormsModule } from '@angular/forms';

import { ChildComponent } from '../child/child.component';

@Component({
  selector: 'app-parent',
  templateUrl: './parent.component.html',
  styleUrl: './parent.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [FormsModule, ChildComponent],
})
export class ParentComponent
  implements
    OnInit,
    OnChanges,
    DoCheck,
    AfterContentInit,
    AfterContentChecked,
    AfterViewInit,
    AfterViewChecked,
    OnDestroy
{
  // signal() replaces plain class property; ngModel stays valid with FormsModule
  readonly typedWord = signal<string>('initial');

  // NOTE: ParentComponent has no @Input() — ngOnChanges does NOT fire here.
  // It is shown via ChildComponent.ngOnChanges (kept as legacy) and compared
  // with effect() in ChildComponent (see Angular 21 annotation there).
  constructor() {
    console.log(
      `Constructor of ParentComponent triggered with typed value ${this.typedWord()}`,
    );
  }

  ngOnChanges(): void {
    console.log(
      `ngOnChanges of ParentComponent triggered with typed value ${this.typedWord()}`,
    );
  }

  ngOnInit(): void {
    console.log(
      `ngOnInit of ParentComponent triggered with typed value ${this.typedWord()}`,
    );
  }

  ngDoCheck(): void {
    console.log(
      `ngDoCheck of ParentComponent triggered with typed value ${this.typedWord()}`,
    );
  }

  ngAfterContentInit(): void {
    console.log(
      `ngAfterContentInit of ParentComponent triggered with typed value ${this.typedWord()}`,
    );
  }

  ngAfterContentChecked(): void {
    console.log(
      `ngAfterContentChecked of ParentComponent triggered with typed value ${this.typedWord()}`,
    );
  }

  ngAfterViewInit(): void {
    console.log(
      `ngAfterViewInit of ParentComponent triggered with typed value ${this.typedWord()}`,
    );
  }

  ngAfterViewChecked(): void {
    console.log(
      `ngAfterViewChecked of ParentComponent triggered with typed value ${this.typedWord()}`,
    );
  }

  ngOnDestroy(): void {
    console.log(
      `ngOnDestroy of ParentComponent triggered with typed value ${this.typedWord()}`,
    );
  }
}
