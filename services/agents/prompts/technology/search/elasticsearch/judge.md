# Technology: Elasticsearch review

Indices and queries in Elasticsearch are defective when:
- an index relies on dynamic mapping, or a field used for exact filters, sorting or aggregations is not `keyword`;
- a field type is changed in place on an existing index instead of in a new index filled with `_reindex`;
- application code names a concrete index instead of an alias;
- a condition that must not affect relevance sits in `must` instead of in the `filter` clause of a `bool` query;
- paging goes past `index.max_result_window` with `from` and `size` instead of `search_after` with a point in time;
- a `_bulk` response is taken as success without checking its items;
- user text reaches a `query_string` query.
