# Technology: Meilisearch review

Code that uses Meilisearch is defective when:
- the production instance runs without `MEILI_ENV=production` or with a master key shorter than 16 bytes;
- the application uses the master key, or client code holds a key that can do more than search;
- per-user restrictions on results rely on filters the client sends instead of a tenant token generated on the server;
- a search filters on an attribute missing from `filterableAttributes`;
- a search sorts on an attribute missing from `sortableAttributes`;
- code relies on a write without waiting for its task or without checking that its status is `succeeded`;
- an index is created and filled without an explicit primary key.
