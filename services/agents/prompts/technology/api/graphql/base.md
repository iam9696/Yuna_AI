# Technology: GraphQL

Constraints for GraphQL schemas, resolvers and operations:
- Every value that changes between calls is an operation variable declared with its type (`query GetNode($id: ID!)`) and sent in `variables`; the operation document is a constant string, never interpolated.
- A field is non-null (`!`) only when its resolver never returns null for it.
- The client reads the `errors` list of every response, also when `data` is present; a response that carries `errors` is not a full success.
- A field or enum value that is being replaced is marked `@deprecated(reason: "…")`, and the reason names its replacement.
- A resolver for a field of list items loads through a batching loader created per request (the DataLoader pattern), never with one query per parent item.
