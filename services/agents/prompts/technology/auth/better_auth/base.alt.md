# Technology: Better Auth

Constraints for code that uses Better Auth:
- A catch-all route under `basePath` (`/api/auth` unless configured otherwise) serves the auth handler; Next.js serves it with `toNextJsHandler(auth)` imported from `better-auth/next-js`.
- The Better Auth CLI creates the tables it needs, with `generate` or `migrate`, and runs again whenever a plugin is added.
- The environment of the running app defines `BETTER_AUTH_SECRET` and `BETTER_AUTH_URL`.
- On the server, the session comes from `auth.api.getSession` called with the incoming request's headers.
- Every plugin with a client side is registered twice: in the `plugins` of `betterAuth()` and in the `plugins` of `createAuthClient()`.
- In Next.js, the server plugins end with `nextCookies()` for auth calls that run inside server actions.
