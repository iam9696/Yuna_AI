# Technology: Valibot review

Code that uses Valibot 1 is defective when:
- after validating, it goes on with the original input instead of the `output` the parse returned;
- a hand-written type duplicates a schema instead of coming from `v.InferOutput` or `v.InferInput`;
- a validation or transformation is chained as a method on a schema instead of passed to `v.pipe`;
- an async check or transform sits inside a sync pipe, object or schema, or is parsed with `v.parse` or `v.safeParse`;
- `v.object` is used where unknown entries must be rejected or kept.
