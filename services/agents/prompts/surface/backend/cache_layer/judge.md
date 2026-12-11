# Surface: Cache Layer review

A cache layer is defective when:
- an entry is written without an expiry time;
- after a write to the source, an entry derived from the changed data still serves the old value until it expires;
- the key omits an input that changes the value, or a value that is not public is served to a user or scope it does not belong to;
- an expired entry read by many callers is recomputed by all of them at once;
- a datum exists only in the cache, or reads fail while the cache is unavailable instead of going to the source.
