# Surface: Admin API

The operations administrators use to manage accounts, content and configuration.

Responsibilities:
- An admin operation runs only for a session authenticated with more than one factor.
- On every request, the server verifies that the caller holds the particular administrative permission the operation requires.
- Every admin operation that alters state or reads data of another account leaves a record of the admin who acted, the operation, its target, the time and the result.
- No admin response contains the password hashes, tokens, keys or other secrets of the accounts it displays.

Boundary:
- Admin operations are served from their own entry point, separate from the public API; no public route leads to them.
