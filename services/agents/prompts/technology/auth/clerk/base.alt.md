# Technology: Clerk

Constraints for code that uses Clerk for Next.js (`@clerk/nextjs`):
- The Next.js middleware file (`proxy.ts` from Next.js 16) exports `clerkMiddleware()` with a matcher that reaches pages and API routes; no `authMiddleware`.
- Nothing is protected by `clerkMiddleware()` alone: every route to protect goes into a `createRouteMatcher` and is guarded with `auth.protect()`.
- The root layout wraps the application in `<ClerkProvider>`.
- Every call to `auth()` from `@clerk/nextjs/server` is preceded by `await`.
- Where only the identity matters, the code takes `userId` from `auth()`; `currentUser()` appears only where the user object's fields are read.
