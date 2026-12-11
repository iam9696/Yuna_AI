# Technology: Zod

Constraints for data validated with Zod 4 schemas:
- Untrusted data is checked with `safeParse`, or with `parse` inside a `try`, and the code goes on with the returned `data`, never with the original input.
- The type of validated data is inferred from its schema with `z.infer<typeof Schema>`, or `z.input` and `z.output` when the schema transforms; no hand-written type duplicates a schema.
- A schema with an async refinement or transform is parsed with `parseAsync` or `safeParseAsync`.
- String formats are top-level schemas (`z.email()`, `z.uuid()`, `z.url()`) and a custom message is passed as `error`; the deprecated `z.string().email()` and `message` forms are not used.
- An object that rejects unknown keys is `z.strictObject` and one that keeps them is `z.looseObject`; `z.object` drops them from the output, and `.strict()` and `.passthrough()` are not used.
- Validation errors are read from `error.issues`, each with its `path` and `message`, or shaped with `z.flattenError` or `z.treeifyError`; the deprecated `.flatten()` and `.format()` are not used.
