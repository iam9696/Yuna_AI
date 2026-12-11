# Technology: Vite

Constraints for code built and served by Vite:
- Vite transpiles TypeScript without checking types: type errors are caught by a separate `tsc --noEmit` step.
- Vite compiles each file on its own: `isolatedModules` is on in `tsconfig.json`, and type-only imports use `import type`.
- Client code reads configuration only through `import.meta.env`, where only variables prefixed `VITE_` arrive; it reads nothing from `process.env`.
- A `VITE_` variable ends up in the client bundle: no secret carries that prefix.
- Files in the public directory are referenced by root-absolute URL and never imported from source; an asset that source imports lives outside it.
- Browser code imports no Node built-in module: Vite does not polyfill them.
