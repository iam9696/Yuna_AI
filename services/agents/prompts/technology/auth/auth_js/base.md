# Technology: Auth.js

Constraints for code written against Auth.js v5 (`next-auth` 5):
- One `NextAuth()` call exports `handlers`, `auth`, `signIn` and `signOut`; the catch-all `[...nextauth]` route handler re-exports `GET` and `POST` from `handlers`.
- Server code reads the session by calling `auth()`; `getServerSession` and `getToken` are not used.
- `AUTH_SECRET` is set in the environment the app runs in for production.
- The Credentials provider is used only with the `jwt` session strategy.
- A field added to the session is written into the token in the `jwt` callback and exposed in the `session` callback.
- OAuth provider credentials come from `AUTH_<PROVIDER>_ID` and `AUTH_<PROVIDER>_SECRET`, the names Auth.js infers.
