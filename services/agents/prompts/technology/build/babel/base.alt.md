# Technology: Babel

Constraints for code that Babel compiles:
- Configuration for the whole project goes in a `babel.config.*` file at its root; a `.babelrc.*` file covers only the files of the package that contains it.
- `@babel/preset-env` always has targets, given by its `targets` option or by a browserslist configuration; no preset-env entry goes without them.
- Babel strips TypeScript types and checks none of them: a separate `tsc --noEmit` step reports type errors; a passing Babel build says nothing about types.
- Every TypeScript file must compile in isolation: `import type` and `export type` for what is only a type, and no `export =` or `import =`.
- Plugins come before presets: plugins apply in listed order, presets in reverse order, and the plugin whose transform goes first is listed first.
