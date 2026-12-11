# Technology: Bun

Stack constraints for artifacts targeting Bun (runtime/package manager):
- `bun install` for deps; `bun run <script>` for execution.
- `bun --hot` for hot reload in dev; do not introduce nodemon/tsx watch alongside.
- `Bun.serve` over `http` for new servers; existing `http` is legacy.
- Native `Bun.file`/`Bun.write` over `node:fs` for simple cases.
