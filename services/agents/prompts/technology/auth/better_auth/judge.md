# Technology: Better Auth review

Code written against Better Auth is defective when:
- no catch-all route under `basePath` serves the auth handler, or in Next.js it is not served through `toNextJsHandler(auth)`;
- a table or column Better Auth or one of its plugins needs is missing from the schema the CLI generates;
- the environment of the app does not define `BETTER_AUTH_SECRET` or `BETTER_AUTH_URL`;
- server code calls `auth.api.getSession` without the headers of the incoming request;
- a plugin with a client counterpart is registered in only one of `betterAuth()` and `createAuthClient()`;
- a Next.js app calls Better Auth from server actions without `nextCookies()` as the last server plugin.
