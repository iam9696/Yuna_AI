# Technology: Vite

Constraints for code that Vite builds and serves:
- Vite strips TypeScript types and checks none of them: a separate `tsc --noEmit` step reports type errors.
- Vite transforms files one at a time: `tsconfig.json` sets `isolatedModules` to true, and every import of types alone is written `import type`.
- Code for the browser gets configuration from `import.meta.env` alone, which carries only the variables named with the `VITE_` prefix; `process.env` is never read there.
- Every `VITE_` variable is shipped inside the client bundle: a secret never gets that prefix.
- A file of the public directory is used through its root-absolute URL and is not imported by source; assets imported by source sit outside that directory.
- No Node built-in module is imported by code for the browser: Vite provides no polyfill for them.
