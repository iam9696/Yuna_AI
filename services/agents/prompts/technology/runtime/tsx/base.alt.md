# Technology: tsx

Constraints for TypeScript that tsx 4 runs:
- tsx executes TypeScript and checks none of its types: a separate `tsc --noEmit` step reports type errors.
- Every file must compile on its own: `tsconfig.json` turns `isolatedModules` on, an import that only brings types uses `import type`, and nothing depends on `emitDecoratorMetadata`.
- Only a development script uses `tsx watch`; any other script calls tsx a single time and ends.
- The tsx that runs is the one installed in the project, called from a package script or its local binary; no global install of tsx exists.
