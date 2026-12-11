# Technology: Svelte

Constraints for components built with Svelte 5:
- State that must drive the markup is declared with the `$state` rune.
- What is computed from other state is a `$derived`, never a value assigned from inside `$effect`.
- A component reads its props with `let { … } = $props()`; with runes in use, there is no `export let`.
- Handlers for DOM events are written as attributes like `onclick={…}`; there is no `on:` directive.
- To notify its parent, a component calls a callback prop; `createEventDispatcher` is not used.
- A parent passes content as a snippet, which the component renders with `{@render …}`; there are no `<slot>` elements.
