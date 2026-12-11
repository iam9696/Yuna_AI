# Surface: Authentication Service

The service that settles who the caller is: signing in, signing out, sessions and password recovery.

Responsibilities:
- Whether the account exists or not, a failed sign-in and a password reset request receive the same answer.
- A password is kept only as a salted hash produced by a deliberately slow password-hashing function; never as plain text, never under reversible encryption.
- The password rules check a minimum length and a list of known compromised passwords, with no rules on character composition and no forced change at intervals.
- Failed sign-in attempts in a row are slowed down per account and per source.
- Every sign-in gets a fresh session identifier, and signing out ends the session on the server.
- A password reset token is random, works once and expires.

Boundary:
- The service settles who the caller is; what that identity may do is not decided in it.
