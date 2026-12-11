# Surface: Search Index

The structure that answers text searches over the records of the system.

Responsibilities:
- Every creation, update and deletion in the source reaches the index, deletions included.
- Text is analysed the same way when it is indexed and when it is queried: the same tokenization, case folding and accent folding.
- Results contain only documents the requester may read, filtered inside the query, before paging and counting.
- User input enters the query as a term value, never as query syntax.

Boundary:
- The index is derived from the source of record and can be rebuilt entirely from it; it is never the only copy of a datum.
