# Technology: Auth.js review

Code written against Auth.js v5 is defective when:
- `handlers`, `auth`, `signIn` and `signOut` do not come from one `NextAuth()` call, or the `[...nextauth]` route handler does not export `GET` and `POST` from `handlers`;
- server code reads the session with `getServerSession` or `getToken` instead of `auth()`;
- the production environment does not define `AUTH_SECRET`;
- the Credentials provider is configured with a session strategy other than `jwt`;
- it reads a session field that the `jwt` callback does not write into the token or the `session` callback does not expose;
- an OAuth provider reads its credentials from names other than `AUTH_<PROVIDER>_ID` and `AUTH_<PROVIDER>_SECRET`.
