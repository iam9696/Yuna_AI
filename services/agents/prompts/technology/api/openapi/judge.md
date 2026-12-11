# Technology: OpenAPI review

An OpenAPI document is defective when:
- an operation has no `operationId`, or two operations share one;
- a `{name}` in a path template has no parameter of that name with `in: path` and `required: true`;
- a schema, parameter or response is repeated inline instead of being defined under `components` and referenced, or a `$ref` does not resolve;
- a 3.1 document marks a nullable value with `nullable` instead of listing `"null"` among its types;
- a `security` requirement names a scheme that `components.securitySchemes` does not declare.
