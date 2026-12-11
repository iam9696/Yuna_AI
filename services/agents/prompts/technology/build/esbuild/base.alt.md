# Technology: esbuild

Constraints for code that esbuild builds:
- esbuild removes TypeScript types and checks none of them: a separate `tsc --noEmit` step reports type errors.
- Every file must compile on its own: `tsconfig.json` turns `isolatedModules` on, and an import that only brings types uses `import type`.
- An output that has to include its imports is built with `bundle` on; with it off, files are transformed one by one and imports are left untouched.
- `platform` states the environment of the output: `browser` (default), `node` or `neutral`. Only `node` resolves Node built-in modules.
- Code for the browser gets build-time values only from identifiers replaced by `define`; apart from `NODE_ENV`, it reads nothing from `process.env`.
