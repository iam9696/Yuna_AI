# Technology: Meilisearch

Constraints for code that sends documents to Meilisearch and searches them:
- In production the instance starts with `MEILI_ENV=production` and a master key no shorter than 16 bytes.
- The master key only manages API keys; indexing on the server uses an admin API key, and searching from the client uses a search API key or a tenant token.
- Per-user restrictions on results come from a tenant token that the server generates, with the restricting filter in its `searchRules`; filters sent by the client restrict nothing.
- `filterableAttributes` lists each attribute a search filters on, before any search filters on it.
- `sortableAttributes` lists each attribute a search sorts on, before any search sorts on it.
- Writes of documents and settings run as asynchronous tasks; code that relies on a write waits for the task and confirms its status is `succeeded`.
- Each index gets an explicit primary key, at its creation or with the first documents added to it.
