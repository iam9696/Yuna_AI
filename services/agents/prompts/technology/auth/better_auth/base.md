# Technology: Better Auth

Constraints for code written against Better Auth:
- The auth handler is mounted on a catch-all route under the configured `basePath`, `/api/auth` by default; in Next.js through `toNextJsHandler(auth)` from `better-auth/next-js`.
- The tables Better Auth needs are created with its CLI, `generate` or `migrate`, and generated again after a plugin is added.
- `BETTER_AUTH_SECRET` and `BETTER_AUTH_URL` are set in the environment the app runs in.
- Server code reads the session with `auth.api.getSession`, passing the headers of the incoming request.
- A plugin that has a client counterpart is added both to the `plugins` of `betterAuth()` and to the `plugins` of `createAuthClient()`.
- In Next.js, `nextCookies()` is in the server plugins, last in the list, for auth calls made from server actions.
