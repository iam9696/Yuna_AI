# Technology: Yup review

Code that uses Yup 1 is defective when:
- `validate` is not awaited, or `validateSync` runs on a schema with an async test;
- a form or payload is validated with the default `abortEarly: true`, or its errors are read without `ValidationError.inner`;
- after validating, it goes on with the original input instead of the value `validate` resolved to;
- a field that must be present lacks `.required()`, or a field that admits `null` lacks `.nullable()`;
- a hand-written type duplicates a schema instead of coming from `InferType`;
- an object that must reject undeclared keys has neither `.noUnknown()` nor `stripUnknown: true`.
