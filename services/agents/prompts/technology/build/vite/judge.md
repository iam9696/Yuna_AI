# Technology: Vite review

A Vite setup is defective when:
- no `tsc --noEmit` step checks the types that the Vite build strips;
- `tsconfig.json` leaves `isolatedModules` off, or an import of types alone lacks `import type`;
- browser code reads `process.env`, or reads from `import.meta.env` a variable without the `VITE_` prefix;
- a secret is stored in a variable with the `VITE_` prefix;
- source code imports a file of the public directory, or references such a file by a path other than its root-absolute URL;
- browser code imports a Node built-in module.
