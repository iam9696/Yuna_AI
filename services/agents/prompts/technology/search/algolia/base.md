# Technology: Algolia

Constraints for code that indexes and searches with Algolia:
- The Admin API key and every key with write or settings permissions stay on the server; frontend code uses a search-only API key or a secured API key.
- Results restricted per user are enforced with a secured API key generated on the server with the restricting filters embedded; a filter the frontend sends restricts nothing.
- With `algoliasearch` v5, each call names its index in its parameters, as in `searchSingleIndex({ indexName, searchParams })` or `saveObjects({ indexName, objects })`; `initIndex`, removed in v5, is not used.
- `searchableAttributes` is set explicitly, listing only the attributes users search, in order of importance.
- Every attribute used in filters or facets is declared in `attributesForFaceting`, with `filterOnly()` when it is never shown as a facet.
- Each sort order by an attribute is served by a replica index that ranks by that attribute; the primary index is not re-sorted per query.
