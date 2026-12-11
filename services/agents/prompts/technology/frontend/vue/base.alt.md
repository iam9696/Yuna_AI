# Technology: Vue

Constraints for components built with Vue 3:
- Every single-file component is written with `<script setup>` and the Composition API.
- In script code, a `ref` is always accessed through `.value`; the template is the only place that unwraps it.
- A `reactive()` object is never destructured or swapped for a new object; its properties are exposed with `toRefs`.
- Props are never assigned by the component that receives them: it emits an event declared with `defineEmits`, or uses `defineModel`.
- `:key` on every `v-for` is bound to a stable value that no other item shares.
- An element carries either `v-if` or `v-for`, never both.
