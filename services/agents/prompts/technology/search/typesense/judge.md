# Technology: Typesense review

Code that uses Typesense is defective when:
- a search facets on a field the schema does not declare with `facet: true`;
- a search has no `query_by`, or names a field that is not a `string` or `string[]` field of the schema;
- the admin API key, or any key that can do more than `documents:search`, reaches client code;
- per-user restrictions on results rely on filters the client sends instead of a scoped search key generated on the server;
- an import has no explicit `action`, or its response is taken as success without checking each line;
- application code names a concrete collection instead of an alias.
