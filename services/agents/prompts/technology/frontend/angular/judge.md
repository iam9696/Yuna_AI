# Technology: Angular review

An application written with Angular is defective when:
- a component, directive or pipe is not standalone, or is declared in an `NgModule`, or its template uses something missing from its `imports`;
- a template uses `*ngIf`, `*ngFor` or `ngSwitch` instead of `@if`, `@for` and `@switch`;
- a `@for` block has no `track` expression;
- a class receives its dependencies as constructor parameters instead of calling `inject()`;
- state that the template reads and that changes is held in plain mutable fields instead of signals;
- a component declares inputs or outputs with the `@Input` or `@Output` decorators instead of `input()` and `output()`;
- a component subscribes to an Observable and the subscription survives the component's destruction.
