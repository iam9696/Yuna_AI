# Surface: Search Index review

A search index is defective when:
- a creation, update or deletion in the source never reaches the index, or a deleted record is still found;
- text is analysed one way when indexed and another way when queried;
- a result, or the total, includes a document the requester may not read, or access is filtered after paging or counting;
- user input is interpreted as query syntax;
- a datum exists only in the index, or the index cannot be rebuilt from the source of record.
