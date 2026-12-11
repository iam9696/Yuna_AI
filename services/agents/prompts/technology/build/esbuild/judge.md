# Technology: esbuild review

An esbuild setup is defective when:
- no `tsc --noEmit` step checks the types that the esbuild build strips;
- `isolatedModules` is off, or a type-only import is written without `import type`;
- an output meant to contain its imports is built without `bundle`;
- `platform` does not match where the output runs, or code bundled for `browser` imports a Node built-in module;
- browser code reads a `process.env` value other than `NODE_ENV`, or a build-time value that `define` does not replace.
