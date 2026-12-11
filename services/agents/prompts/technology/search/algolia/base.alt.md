# Technology: Algolia

Constraints for code that sends records to Algolia and queries them:
- Only the server holds the Admin API key or any key allowed to write or change settings; the frontend works with a search-only API key or a secured API key.
- Per-user restrictions on results come from a secured API key that the server generates with the restricting filters inside it; filters sent by the frontend restrict nothing.
- Under `algoliasearch` v5, every call carries its index name among its parameters, for example `searchSingleIndex({ indexName, searchParams })` or `saveObjects({ indexName, objects })`; there is no `initIndex`, which v5 removed.
- `searchableAttributes` is declared explicitly and holds only the attributes people search, ordered by importance.
- `attributesForFaceting` declares each attribute that filters or facets use, marked `filterOnly()` when it never appears as a facet.
- A replica index ranked by an attribute serves each sort order on that attribute; queries never re-sort the primary index.
