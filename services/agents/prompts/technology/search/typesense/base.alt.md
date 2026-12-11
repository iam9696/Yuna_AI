# Technology: Typesense

Constraints for code that sends documents to Typesense and searches them:
- The collection schema marks with `facet: true` each field that `facet_by` uses.
- `query_by` lists, in every search, the fields searched, all of them `string` or `string[]` fields of the schema.
- Only the server holds the admin API key; the client searches with a key whose sole action is `documents:search`.
- Per-user restrictions on results come from a scoped search key that the server generates with the restricting `filter_by` inside it; filters sent by the client restrict nothing.
- Bulk writes go through the import endpoint with an explicit `action`, `upsert` for instance, and each line of the response is checked for `success: true`.
- Application code reaches collections only through an alias; a schema change creates a new collection and then points the alias at it.
