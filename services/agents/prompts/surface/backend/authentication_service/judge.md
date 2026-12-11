# Surface: Authentication Service review

An authentication service is defective when:
- a failed sign-in or a password reset request answers differently for an account that exists and for one that does not;
- a password is stored in plain text, reversibly encrypted, or hashed without a salt or with a fast general-purpose hash;
- the password rules demand character classes or a periodic change, or do not check a minimum length and known compromised passwords;
- failed sign-in attempts can be repeated without limit against an account or from one source;
- the session identifier stays the same across sign-in, or a session remains valid on the server after sign-out;
- a reset token is predictable, works more than once or never expires;
- the service decides what an identity may do.
