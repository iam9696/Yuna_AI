# Technology: Elasticsearch

Constraints for indices and queries in Elasticsearch:
- Each index has an explicit mapping; fields used for exact filters, sorting or aggregations are `keyword`, and fields searched as full text are `text`.
- The type of an existing field is never changed in place; the change goes into a new index, and the data is copied into it with `_reindex`.
- Applications read and write through an index alias, and a reindex ends by moving the alias to the new index.
- Conditions that must not affect relevance, such as status, ranges and permissions, go in the `filter` clause of a `bool` query, not in `must`.
- Paging beyond `index.max_result_window`, 10,000 hits by default, uses `search_after` with a point in time; `from` and `size` page only within that window.
- Many documents are written with the `_bulk` API, and its response is checked item by item; a 200 response can still carry failed items.
- User text is searched with `match`, `multi_match` or `simple_query_string`; `query_string` never receives user input.
