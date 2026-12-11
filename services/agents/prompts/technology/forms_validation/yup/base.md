# Technology: Yup

Constraints for data validated with Yup 1 schemas:
- `validate` returns a promise and is awaited; `validateSync` is used only on schemas without async tests.
- Validation of a form or a payload passes `{ abortEarly: false }` and reads every failure from `ValidationError.inner`; the default `abortEarly: true` stops at the first one.
- The code goes on with the value `validate` resolves to, cast by the schema, never with the original input.
- A field that must be present is marked `.required()` and a field that admits `null` is marked `.nullable()`; without them the schema accepts `undefined` and rejects `null`.
- The type of validated data comes from its schema with `InferType<typeof schema>`; no hand-written type duplicates a schema.
- An object that rejects keys it does not declare uses `.noUnknown()`, and `stripUnknown: true` removes them; by default unknown keys pass through.
