# Technology: Svelte

Constraints for components written with Svelte 5:
- Reactive state is declared with the `$state` rune.
- A value computed from other state is declared with `$derived`, not assigned inside `$effect`.
- Props are read with `let { … } = $props()`; a component that uses runes declares no `export let`.
- DOM event handlers are attributes such as `onclick={…}`; the `on:` directive is not used.
- A component tells its parent about an event by calling a callback prop, not through `createEventDispatcher`.
- Content passed into a component is a snippet rendered with `{@render …}`; `<slot>` elements are not used.
