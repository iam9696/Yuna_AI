# Technology: Zod review

Code that uses Zod 4 is defective when:
- after validating, it goes on with the original input instead of the `data` the parse returned;
- a hand-written type duplicates a schema instead of being inferred with `z.infer`, `z.input` or `z.output`;
- a schema with an async refinement or transform is parsed with `parse` or `safeParse`;
- a string format is chained to `z.string()`, or a custom message is passed as `message`;
- an object schema uses `.strict()` or `.passthrough()`, or `z.object` is used where unknown keys must be rejected or kept;
- errors are read with `.flatten()` or `.format()`.
