# Surface: Cache Layer

A store of copies of data or results, served in place of the source to answer faster.

Responsibilities:
- Every entry has an expiry time.
- A write to the source invalidates or updates every entry derived from the data it changes.
- The key includes every input that changes the cached value, including the user or scope the value belongs to when it is not public.
- When a heavily read entry expires, one caller recomputes it while the others wait for that result or receive the previous value.

Boundary:
- The cache is never the only copy of a datum: when it is unavailable, reads go to the source.
