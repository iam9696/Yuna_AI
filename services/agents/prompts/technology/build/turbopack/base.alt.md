# Technology: Turbopack

Constraints for Next.js builds that Turbopack bundles:
- `next dev` and `next build` appear in the scripts with no `--webpack` flag; in Next.js 16 both bundle with Turbopack.
- There is no `webpack` function in `next.config`: Next.js 16 makes `next build` fail when one is present.
- Turbopack is configured under the `turbopack` key at the top level of `next.config`; nothing goes under `experimental.turbo`.
- A file transform is a webpack loader listed in `turbopack.rules`; webpack plugins have no counterpart in Turbopack and none is added.
