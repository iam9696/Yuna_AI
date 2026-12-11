# Technology: Next.js

Stack constraints for artifacts targeting Next.js:
- App Router: the `app/` directory is the route tree — a route is `app/<segment>/page.tsx`, the shared shell is `app/layout.tsx`; no custom router.
- Server Components by default; `'use client'` at the top of a module only where interactivity requires it.
- Request APIs (`cookies()`, `headers()`, `params`, `searchParams`) are async: `await` them before use.
- Metadata via `export const metadata` or `generateMetadata()`; never `<head>` manipulation.
- Server-side mutations via Server Actions (`'use server'`).
- File placement follows the capas of the DATOS DE LA CORRIDA block: routes live in the capa whose papel is `entrypoint`; sections and components live in the capas the block declares.
