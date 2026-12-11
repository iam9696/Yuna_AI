# Surface: Authentication Service

The service that establishes who the caller is: sign-in, sign-out, sessions and password recovery.

Responsibilities:
- A failed sign-in and a password reset request get the same response whether the account exists or not.
- Passwords are stored only as salted hashes from a deliberately slow password-hashing function, never in plain text or reversibly encrypted.
- Password rules check a minimum length and a list of known compromised passwords; they impose no character-composition rules and no periodic forced change.
- Repeated failed sign-in attempts are throttled per account and per source.
- Sign-in issues a new session identifier, and sign-out invalidates the session on the server.
- A password reset token is random, single-use and expires.

Boundary:
- The service establishes who the caller is; it does not decide what that identity may do.
