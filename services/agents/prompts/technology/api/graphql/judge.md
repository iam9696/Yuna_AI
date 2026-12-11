# Technology: GraphQL review

GraphQL code is defective when:
- an operation document is built by interpolating or concatenating values into its text instead of declaring typed variables and sending them in `variables`;
- a field is declared non-null (`!`) and its resolver can return null for it;
- client code reads `data` and ignores the `errors` list of the same response, or treats a response with `errors` as a full success;
- a field or enum value that is being replaced carries no `@deprecated` directive, or its `reason` does not name the replacement;
- a resolver for a field of list items issues one query per parent item, or shares one batching loader across requests.
