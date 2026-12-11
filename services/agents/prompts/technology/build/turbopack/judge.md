# Technology: Turbopack review

A Next.js build bundled with Turbopack is defective when:
- a script runs `next dev` or `next build` with `--webpack`;
- `next.config` declares a `webpack` function;
- Turbopack options sit under `experimental.turbo` instead of the top-level `turbopack` key;
- a file transform relies on a webpack plugin, or a loader is declared anywhere other than `turbopack.rules`.
