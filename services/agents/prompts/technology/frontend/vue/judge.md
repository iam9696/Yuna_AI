# Technology: Vue review

A component written with Vue 3 is defective when:
- it is not written with `<script setup>` and the Composition API;
- script code reads or writes a `ref` without `.value`;
- a `reactive()` object is destructured or replaced as a whole;
- it assigns to one of its props instead of emitting an event declared with `defineEmits` or using `defineModel`;
- a `v-for` has no `:key`, or binds it to the index or to a value that is not unique and stable;
- an element carries both `v-if` and `v-for`.
