# Technology: Algolia review

Code that uses Algolia is defective when:
- the Admin API key, or a key with write or settings permissions, reaches frontend code;
- per-user restrictions on results rely on filters the frontend sends instead of a secured API key generated on the server;
- it calls `initIndex`, or otherwise uses a call shape that `algoliasearch` v5 removed;
- an index has no explicit `searchableAttributes`, or lists attributes users do not search;
- a query filters or facets on an attribute missing from `attributesForFaceting`;
- a sort order by an attribute has no replica index ranked by it.
