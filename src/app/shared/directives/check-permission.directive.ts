import { Directive, TemplateRef, ViewContainerRef, effect, inject, input } from '@angular/core';

// Structural directive — Angular 21 pattern: input() signals + effect() replace
// @Input setters + ngOnChanges for reactive DOM manipulation.
@Directive({
  selector: '[appCheckPermission]',
})
export class CheckPermissionDirective {
  readonly appCheckPermission = input<boolean>(false);
  readonly appCheckPermissionSecondPermission = input<boolean>(false);

  private readonly templateRef = inject(TemplateRef<unknown>);
  private readonly viewContainer = inject(ViewContainerRef);

  constructor() {
    effect(() => {
      if (this.appCheckPermission() && this.appCheckPermissionSecondPermission()) {
        this.viewContainer.createEmbeddedView(this.templateRef);
      } else {
        this.viewContainer.clear();
      }
    });
  }
}
