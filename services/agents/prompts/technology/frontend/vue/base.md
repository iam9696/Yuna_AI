# Technology: Vue

Constraints for components written with Vue 3:
- Single-file components use `<script setup>` with the Composition API.
- A `ref` is read and written through `.value` in script code; only the template unwraps it.
- An object made with `reactive()` is neither destructured nor replaced as a whole; `toRefs` exposes its properties.
- A component never assigns to its props; it emits an event declared with `defineEmits`, or binds the value with `defineModel`.
- Each `v-for` binds `:key` to a stable value unique to its item.
- `v-if` and `v-for` never sit on the same element.
