# Technology: tsx

Constraints for TypeScript run with tsx 4:
- tsx runs TypeScript without checking types: type errors are caught by a separate `tsc --noEmit` step.
- Each file compiles in isolation: `isolatedModules` is on in `tsconfig.json`, type-only imports use `import type`, and no code relies on `emitDecoratorMetadata`.
- `tsx watch` appears only in a development script; every other script runs tsx once and exits.
- tsx runs from the project's own installation, through a package script or the local binary; it is never installed globally.
