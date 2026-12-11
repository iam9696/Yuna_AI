# Technology: Angular

Constraints for applications written with Angular:
- Components, directives and pipes are standalone and list in `imports` what their template uses; no `NgModule` declares them. Since Angular 19 `standalone` is the default.
- Templates use the built-in control flow blocks `@if`, `@for` and `@switch`, not `*ngIf`, `*ngFor` or `ngSwitch`.
- Each `@for` block declares `track` with an expression that identifies each item.
- Dependencies are obtained with the `inject()` function, not through constructor parameters.
- Component state is held in signals (`signal`, `computed`), not in plain mutable fields read by the template.
- Component inputs are declared with `input()` and outputs with `output()`, not with the `@Input` and `@Output` decorators.
- Every Observable subscription a component makes ends when the component is destroyed: through the `async` pipe, `toSignal` or `takeUntilDestroyed`.
