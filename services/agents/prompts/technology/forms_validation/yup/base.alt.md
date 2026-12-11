# Technology: Yup

Constraints for data checked with Yup 1 schemas:
- `validate` gives back a promise, which is awaited; `validateSync` runs only on schemas that have no async tests.
- Validating a form or a payload sets `{ abortEarly: false }` and collects all failures from `ValidationError.inner`; with the default `abortEarly: true`, validation halts at the first failure.
- Continue with the value `validate` resolves to, as the schema cast it; the original input is not used afterwards.
- Mark with `.required()` each field that must be there and with `.nullable()` each field that may be `null`; a schema without them lets `undefined` through and refuses `null`.
- Types of validated data are derived from the schema through `InferType<typeof schema>`; no type is written by hand to mirror a schema.
- Objects that must refuse undeclared keys call `.noUnknown()`, and `stripUnknown: true` drops them; left alone, unknown keys go through.
