# Technology: Valibot

Constraints for data checked with Valibot 1 schemas:
- Validate untrusted data through `v.safeParse`, or `v.parse` wrapped in a `try`, and continue with the `output` it returns; the original input is not used after validation.
- Types of validated data are taken from the schema with `v.InferOutput<typeof Schema>`, and `v.InferInput` for what goes in; no type is written by hand to mirror a schema.
- Every validation or transformation is an action inside `v.pipe(schema, …actions)` (`v.pipe(v.string(), v.email())`); nothing is chained as a method on a schema.
- Once a check or transform is async, the schema uses async variants up to its root (`v.pipeAsync`, `v.checkAsync`, `v.objectAsync`…) and goes through `v.parseAsync` or `v.safeParseAsync`.
- Objects that must refuse unknown entries are `v.strictObject`, objects that must keep them are `v.looseObject`; plain `v.object` strips them.
