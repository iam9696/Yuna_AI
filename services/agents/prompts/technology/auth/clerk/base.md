# Technology: Clerk

Constraints for code written against Clerk for Next.js (`@clerk/nextjs`):
- `clerkMiddleware()` runs in the Next.js middleware file, `proxy.ts` from Next.js 16, with a matcher that covers pages and API routes; `authMiddleware` is not used.
- `clerkMiddleware()` leaves every route public: each protected route is matched with `createRouteMatcher` and protected with `auth.protect()`.
- `<ClerkProvider>` wraps the application in the root layout.
- `auth()` from `@clerk/nextjs/server` is awaited.
- Checks that only need the identity read `userId` from `auth()`; `currentUser()` is called only where fields of the user object are needed.
