# Technology: esbuild

Constraints for code built with esbuild:
- esbuild strips TypeScript types without checking them: type errors are caught by a separate `tsc --noEmit` step.
- Each file compiles in isolation: `isolatedModules` is on in `tsconfig.json`, and type-only imports use `import type`.
- Output that must contain its imports is built with `bundle` enabled; without it, each file is transformed alone and its imports stay as written.
- `platform` names where the output runs: `browser` (the default), `node` or `neutral`. Node built-in modules resolve only with `node`.
- Browser output reads build-time values only through identifiers that `define` replaces; it reads no `process.env` value other than `NODE_ENV`.
