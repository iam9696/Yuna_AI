# Technology: Elasticsearch

Constraints for what is indexed into and queried from Elasticsearch:
- Every index declares its mapping explicitly; a field for exact filtering, sorting or aggregation is `keyword`, and a field for full-text search is `text`.
- An existing field never changes type in place; the new type lives in a new index, filled from the old one with `_reindex`.
- Application code reaches indices only through an alias, and every reindex finishes by pointing the alias at the new index.
- Whatever must leave relevance untouched, status, ranges or permissions for instance, sits in the `filter` clause of a `bool` query rather than in `must`.
- Past `index.max_result_window`, 10,000 hits unless changed, pages come from `search_after` with a point in time; `from` and `size` page only inside that limit.
- Bulk writes go through the `_bulk` API, with every item of the response checked; a 200 can still contain items that failed.
- Text that users type goes into `match`, `multi_match` or `simple_query_string`; it never goes into `query_string`.
