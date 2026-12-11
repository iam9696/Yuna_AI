# Surface: Admin API

The operations through which administrators manage accounts, content and configuration.

Responsibilities:
- Admin operations accept only sessions authenticated with multiple factors.
- Each admin operation checks on the server, on every request, that the caller holds the specific administrative permission it needs.
- Each admin operation that changes state or reads another account's data records the acting admin, the operation, its target, the time and the outcome.
- Admin responses never include password hashes, tokens, keys or other secrets of the accounts they show.

Boundary:
- Admin operations live on an entry point of their own, apart from the public API; no public route reaches them.
