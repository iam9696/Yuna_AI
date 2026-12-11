# Technology: GraphQL

Constraints for GraphQL schemas, resolvers and operations:
- A value that varies from call to call goes in as a typed operation variable (`query GetNode($id: ID!)`) passed through `variables`; the text of the operation stays constant and is never built by interpolation.
- Mark a field non-null (`!`) only if its resolver can never return null for it.
- The client checks the `errors` list of each response even when `data` comes back; a response with `errors` does not count as a complete success.
- A field or enum value with a replacement carries `@deprecated(reason: "…")`, whose reason names what replaces it.
- A resolver that runs for each item of a list fetches through a batching loader built for each request (the DataLoader pattern), and never runs one query per parent item.
