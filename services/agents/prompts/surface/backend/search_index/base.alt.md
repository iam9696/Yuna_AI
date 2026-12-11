# Surface: Search Index

The structure that serves text searches across the records of the system.

Responsibilities:
- Each record created, changed or deleted in the source is reflected in the index, deletions as well.
- Indexing and querying analyse text identically: same tokenization, same case folding, same accent folding.
- A search returns only documents the requester is allowed to read, with the filter applied in the query itself, ahead of paging and counting.
- What the user types goes into the query as a term value and never as query syntax.

Boundary:
- The index is built from the source of record and can be rebuilt in full from it; no datum exists only in the index.
