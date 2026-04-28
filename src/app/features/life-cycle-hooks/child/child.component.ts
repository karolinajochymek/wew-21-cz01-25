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
  effect,
  input,
} from '@angular/core';

// LESSON NOTE: Signal inputs (input()) do NOT trigger ngOnChanges.
// Angular 21 replacement: use effect() to react to signal input changes.
// Compare the two approaches:
//   LEGACY (Angular 18):  @Input() word + ngOnChanges → fires on parent change
//   MODERN (Angular 21):  input<string>() + effect(() => ...) → reactive, no lifecycle hook needed
@Component({
  selector: 'app-child',
  templateUrl: './child.component.html',
  styleUrl: './child.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [],
})
export class ChildComponent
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
  // input() signal — ngOnChanges will NOT fire for this property
  readonly word = input<string>('');

  constructor() {
    // effect() is the Angular 21 equivalent of ngOnChanges for signal inputs
    effect(() => {
      console.log(
        `[effect] ChildComponent word signal changed to: ${this.word()}`,
      );
    });

    console.log(
      `Constructor of ChildComponent triggered with input value ${this.word()}`,
    );
  }

  // ngOnChanges fires for @Input() properties ONLY — NOT for input() signals.
  // Keep for teaching comparison; after migration this will NOT be triggered.
  ngOnChanges(): void {
    console.log(
      `ngOnChanges of ChildComponent triggered with input value ${this.word()}`,
    );
  }

  ngOnInit(): void {
    console.log(
      `ngOnInit of ChildComponent triggered with input value ${this.word()}`,
    );
  }

  ngDoCheck(): void {
    console.log(
      `ngDoCheck of ChildComponent triggered with input value ${this.word()}`,
    );
  }

  ngAfterContentInit(): void {
    console.log(
      `ngAfterContentInit of ChildComponent triggered with input value ${this.word()}`,
    );
  }

  ngAfterContentChecked(): void {
    console.log(
      `ngAfterContentChecked of ChildComponent triggered with input value ${this.word()}`,
    );
  }

  ngAfterViewInit(): void {
    console.log(
      `ngAfterViewInit of ChildComponent triggered with input value ${this.word()}`,
    );
  }

  ngAfterViewChecked(): void {
    console.log(
      `ngAfterViewChecked of ChildComponent triggered with input value ${this.word()}`,
    );
  }

  ngOnDestroy(): void {
    console.log(
      `ngOnDestroy of ChildComponent triggered with input value ${this.word()}`,
    );
  }
}
