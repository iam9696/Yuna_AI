# Technology: Svelte review

A component written with Svelte 5 is defective when:
- a variable whose change must update the markup is not declared with `$state`;
- a value computed from other state is assigned inside `$effect` instead of declared with `$derived`;
- it declares props with `export let`, or reads them some other way than `$props()`;
- an element handles a DOM event with the `on:` directive instead of an attribute such as `onclick`;
- it notifies its parent through `createEventDispatcher` instead of a callback prop;
- it renders passed content with `<slot>` instead of a snippet and `{@render …}`.
