# Technology: Valibot

Constraints for data validated with Valibot 1 schemas:
- Untrusted data is checked with `v.safeParse`, or with `v.parse` inside a `try`, and the code goes on with the returned `output`, never with the original input.
- The type of validated data comes from its schema with `v.InferOutput<typeof Schema>`, and `v.InferInput` for the input side; no hand-written type duplicates a schema.
- Validations and transformations are actions passed to `v.pipe(schema, …actions)` (`v.pipe(v.string(), v.email())`); no method is chained onto a schema.
- A schema with an async check or transform is built with the async variants all the way up (`v.pipeAsync`, `v.checkAsync`, `v.objectAsync`…) and parsed with `v.parseAsync` or `v.safeParseAsync`.
- An object that rejects unknown entries is `v.strictObject` and one that keeps them is `v.looseObject`; `v.object` removes them from the output.
