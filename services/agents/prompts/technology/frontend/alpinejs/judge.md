# Technology: Alpine.js review

Markup made interactive with Alpine.js 3 is defective when:
- Alpine is imported as a module and `Alpine.start()` is never called, or is called more than once on the page;
- an `Alpine.data`, `Alpine.store` or `Alpine.plugin` call runs after `Alpine.start()` and outside an `alpine:init` listener;
- a directive reads a name that no `x-data` of its element or its ancestors declares and that is not a store read through `$store`;
- an `x-for` or `x-if` is not on a `<template>`, or its `<template>` has more than one root element;
- an `x-for` over items that can be reordered, added or removed has no `:key`, or a key that is not unique per item;
- an element carries `x-cloak` and no style rule hides `[x-cloak]`.
