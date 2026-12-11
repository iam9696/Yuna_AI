# Technology: Typesense

Constraints for code that indexes and searches with Typesense:
- Every field used in `facet_by` is declared with `facet: true` in the collection schema.
- Every search names in `query_by` the fields it searches, and each one is a `string` or `string[]` field of the schema.
- The admin API key stays on the server; client code searches with a key created with the `documents:search` action only.
- Results restricted per user are enforced with a scoped search key generated on the server with the restricting `filter_by` embedded; a filter the client sends restricts nothing.
- Many documents are written with the import endpoint and an explicit `action`, such as `upsert`, and every line of its response is checked for `success: true`.
- Applications read and write through a collection alias; a schema change builds a new collection and then moves the alias to it.
