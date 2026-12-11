# Technology: OpenAPI

Constraints for OpenAPI documents:
- Every operation declares an `operationId`, unique among all the operations of the document.
- Every `{name}` in a path template has a parameter with that name, `in: path` and `required: true`.
- Schemas, parameters and responses used in more than one place live under `components` and are referenced with `$ref`; every `$ref` resolves.
- In OpenAPI 3.1 a value that can be null lists `"null"` among its types (`type: [string, "null"]`); the `nullable` keyword of 3.0 is not used.
- Every name in a `security` requirement is a scheme declared in `components.securitySchemes`.
