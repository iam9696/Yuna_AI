# Technology: Meilisearch

Constraints for code that indexes and searches with Meilisearch:
- A production instance runs with `MEILI_ENV=production` and a master key of at least 16 bytes.
- The master key serves only to manage API keys; server code indexes with an admin API key, and client code searches with a search API key or a tenant token.
- Results restricted per user are enforced with a tenant token generated on the server, whose `searchRules` carry the restricting filter; a filter the client sends restricts nothing.
- Every attribute a search filters on is declared in `filterableAttributes` before the search uses it.
- Every attribute a search sorts on is declared in `sortableAttributes` before the search uses it.
- Document and settings writes are asynchronous tasks; code that depends on a write waits for its task and checks that its status is `succeeded`.
- The primary key of each index is set explicitly, when the index is created or with its first documents.
