# Technology: Zod

Constraints for data checked with Zod 4 schemas:
- Validate untrusted data with `safeParse`, or `parse` wrapped in a `try`, and continue with the `data` it returns; the original input is not used after validation.
- Types of validated data come from the schema through `z.infer<typeof Schema>`, or `z.input` and `z.output` for schemas that transform; no type is written by hand to mirror a schema.
- Schemas containing an async refinement or transform go through `parseAsync` or `safeParseAsync`.
- Formats are their own top-level schemas (`z.email()`, `z.uuid()`, `z.url()`), and custom messages travel in `error`; neither the deprecated `z.string().email()` nor `message` appears.
- Objects that must refuse unknown keys are `z.strictObject`, objects that must keep them are `z.looseObject`; plain `z.object` strips them, and `.strict()` and `.passthrough()` are not called.
- Errors are taken from `error.issues`, each carrying `path` and `message`, or reshaped with `z.flattenError` or `z.treeifyError`; the deprecated `.flatten()` and `.format()` are not called.
