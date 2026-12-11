# Technology: Alpine.js

Constraints for markup made interactive with Alpine.js 3:
- Alpine imported as a module is started with `Alpine.start()` exactly once per page.
- `Alpine.data`, `Alpine.store` and `Alpine.plugin` are called before `Alpine.start()`, or inside an `alpine:init` listener.
- A directive reads only state declared by the `x-data` of its element or of an ancestor, or a global store through `$store`.
- `x-for` and `x-if` are placed on a `<template>` element with a single root element inside.
- An `x-for` over items that can be reordered, added or removed sets `:key` to a unique value of each item.
- Elements that must stay hidden until Alpine initialises carry `x-cloak`, and the styles contain `[x-cloak] { display: none !important; }`.
