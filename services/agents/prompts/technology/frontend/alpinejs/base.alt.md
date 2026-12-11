# Technology: Alpine.js

Constraints for markup driven by Alpine.js 3:
- When Alpine is imported as a module, the page calls `Alpine.start()` once and only once.
- Every `Alpine.data`, `Alpine.store` and `Alpine.plugin` call runs before `Alpine.start()`, or within an `alpine:init` listener.
- Each directive reads state from the `x-data` of its own element or an ancestor, or from a global store via `$store`, and from nowhere else.
- `x-for` and `x-if` go on a `<template>` element that wraps exactly one root element.
- An `x-for` whose items can be reordered, added or removed binds `:key` to a value unique to each item.
- What must stay hidden until Alpine initialises carries `x-cloak`, backed by the style rule `[x-cloak] { display: none !important; }`.
