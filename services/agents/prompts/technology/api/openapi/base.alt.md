# Technology: OpenAPI

Constraints for OpenAPI documents:
- Each operation has an `operationId`, and no two operations of the document share one.
- For every `{name}` in a path template, a parameter of that name is declared with `in: path` and `required: true`.
- A schema, parameter or response used more than once is defined under `components` and referenced through `$ref`; no `$ref` points to a missing definition.
- With OpenAPI 3.1, a nullable value includes `"null"` in its type list (`type: [string, "null"]`); 3.0's `nullable` keyword does not appear.
- Each name in a `security` requirement matches a scheme declared in `components.securitySchemes`.
