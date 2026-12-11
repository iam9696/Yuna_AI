# Technology: Clerk review

Code written against Clerk for Next.js is defective when:
- the middleware file does not export `clerkMiddleware()`, its matcher leaves out pages or API routes, or it uses `authMiddleware`;
- a route meant to be protected is not matched by a `createRouteMatcher` guarded with `auth.protect()`;
- the root layout does not wrap the application in `<ClerkProvider>`;
- a call to `auth()` from `@clerk/nextjs/server` is not awaited;
- it calls `currentUser()` where it reads only the user's identity.
