import { Directive, ElementRef, HostListener, effect, inject, input } from '@angular/core';

@Directive({
  selector: '[appColorChange]',
})
export class ColorChangeDirective {
  readonly appColorChange = input<string>('red');

  private readonly el = inject(ElementRef);

  constructor() {
    // effect() reads the signal reactively; actual color application done in HostListeners
    effect(() => {
      // Track signal value changes — no-op here; @HostListener handles DOM updates
      void this.appColorChange();
    });
  }

  @HostListener('mouseenter')
  onMouseEnter(): void {
    this.el.nativeElement.style.color = this.appColorChange() || 'red';
  }

  @HostListener('mouseleave')
  onMouseLeave(): void {
    this.el.nativeElement.style.color = 'black';
  }
}
