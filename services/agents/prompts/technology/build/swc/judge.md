# Technology: SWC review

An SWC setup is defective when:
- `jsc.parser.syntax` does not match the source, or files with JSX compile without `tsx` or `jsx` enabled;
- no `tsc --noEmit` step checks the types that SWC strips;
- `isolatedModules` is off, or a type-only import is written without `import type`;
- `.swcrc` declares both `jsc.target` and `env`;
- `module.type` does not match the module system that loads the output.
