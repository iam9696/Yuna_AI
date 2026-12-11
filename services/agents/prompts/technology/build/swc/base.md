# Technology: SWC

Constraints for code compiled with SWC:
- `jsc.parser.syntax` matches the source: `typescript`, with `tsx` enabled for files that contain JSX, or `ecmascript`, with `jsx` enabled for JSX.
- SWC strips TypeScript types without checking them: type errors are caught by a separate `tsc --noEmit` step.
- Each file compiles in isolation: `isolatedModules` is on in `tsconfig.json`, and type-only imports use `import type`.
- The output target comes from `jsc.target` or from `env`, never from both.
- `module.type` matches the module system that loads the output: `es6` for ES modules, `commonjs` for `require`.
