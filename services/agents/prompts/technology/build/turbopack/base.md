# Technology: Turbopack

Constraints for Next.js builds bundled with Turbopack:
- Scripts run `next dev` and `next build` without `--webpack`; Turbopack is the bundler of both in Next.js 16.
- `next.config` declares no `webpack` function: under Next.js 16, `next build` fails when it finds one.
- Turbopack options live in the top-level `turbopack` key of `next.config`; `experimental.turbo` is not used.
- File transforms go through webpack loaders declared in `turbopack.rules`; webpack plugins have no Turbopack equivalent and are not used.
