# Technology: Auth.js

Constraints for code that uses Auth.js v5 (`next-auth` 5):
- A single `NextAuth()` call provides `handlers`, `auth`, `signIn` and `signOut`, and the `[...nextauth]` catch-all route handler exports `GET` and `POST` taken from `handlers`.
- On the server, the session comes from `auth()`; no call to `getServerSession` or `getToken`.
- The production environment of the app defines `AUTH_SECRET`.
- Credentials sign-in runs with `session.strategy` set to `jwt` and with no other strategy.
- Any extra session field is copied into the token by the `jwt` callback and returned by the `session` callback.
- Each OAuth provider reads its credentials from `AUTH_<PROVIDER>_ID` and `AUTH_<PROVIDER>_SECRET`, as Auth.js infers them.
