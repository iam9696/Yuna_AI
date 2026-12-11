# Surface: Admin API review

An admin API is defective when:
- an admin operation runs for a session authenticated with a single factor;
- an admin operation runs for a caller who lacks its specific administrative permission, or the permission is checked only once per area or only in the interface;
- an admin operation that changes state or reads another account's data leaves no record of the acting admin, the operation, its target, the time and the outcome;
- a response includes a password hash, token, key or other secret of an account;
- an admin operation is reachable through a route of the public API.
