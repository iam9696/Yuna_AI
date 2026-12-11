# Surface: Cache Layer

A store holding copies of data or results, served instead of the source to answer sooner.

Responsibilities:
- No entry is written without an expiry time.
- Each write to the source invalidates or refreshes all the entries derived from the data it modifies.
- The key holds every input that alters the cached value, the user or scope it belongs to included whenever the value is not public.
- When an entry read by many callers expires, a single caller recomputes it; the rest wait for its result or get the earlier value.

Boundary:
- A datum never lives only in the cache: with the cache unavailable, reads are served from the source.
