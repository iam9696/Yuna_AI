# Technology: Angular

Constraints for applications built with Angular:
- Every component, directive and pipe is standalone and imports, through `imports`, what its template needs; none is declared in an `NgModule`. From Angular 19 on, `standalone` is the default.
- Conditionals and loops in templates are written with the built-in blocks `@if`, `@for` and `@switch`; `*ngIf`, `*ngFor` and `ngSwitch` are not used.
- A `@for` block always carries `track`, with an expression that tells the items apart.
- A class gets its dependencies by calling `inject()`, never as constructor parameters.
- State that the template reads and that changes lives in signals (`signal`, `computed`), not in plain mutable fields.
- Inputs are declared with `input()` and outputs with `output()`; the `@Input` and `@Output` decorators are not used.
- A subscription to an Observable never outlives its component: it goes through the `async` pipe, `toSignal` or `takeUntilDestroyed`.
