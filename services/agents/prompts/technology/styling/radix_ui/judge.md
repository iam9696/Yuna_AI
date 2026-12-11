# Technology: Radix UI review

An interface built on Radix UI Primitives is defective when:
- a part of a primitive is rendered outside that primitive's `Root`;
- a component under a part with `asChild` does not forward the `ref` it receives or does not spread the received props onto one DOM element;
- the state of a part is styled through class names that component code sets instead of its data attributes;
- a part receives `open`, `value` or `checked` without its `onOpenChange`, `onValueChange` or `onCheckedChange`.
