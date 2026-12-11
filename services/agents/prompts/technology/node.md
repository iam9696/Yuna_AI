# Technology: Node.js

Stack constraints for artifacts targeting Node.js (runtime):
- ESM by default (`"type": "module"`); CommonJS is legacy, not default.
- Filesystem access via `node:fs/promises` over `node:fs` sync APIs unless in a hot path.
- No `__dirname`/`require` in ESM; use `import.meta.url` and `fileURLToPath`.
- Process env via `loadEnvFile()` or explicit `process.env` access; never assume presence.
