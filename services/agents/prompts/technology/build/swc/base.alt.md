# Technology: SWC

Constraints for code that SWC compiles:
- `jsc.parser.syntax` fits the source files: `typescript`, plus `tsx` for files with JSX, or `ecmascript`, plus `jsx` when JSX appears.
- SWC removes TypeScript types and checks none of them: a separate `tsc --noEmit` step reports type errors.
- Every file must compile on its own: `tsconfig.json` turns `isolatedModules` on, and an import that only brings types uses `import type`.
- Either `jsc.target` or `env` sets the output target; the two never appear together.
- `module.type` fits whatever loads the output: `es6` for ES modules, `commonjs` for code loaded with `require`.
