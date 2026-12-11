# Technology: Babel

Constraints for code compiled with Babel:
- Project-wide configuration lives in a `babel.config.*` file at the project root; a `.babelrc.*` file applies only to the files of its own package.
- `@babel/preset-env` runs with declared targets, from its `targets` option or from a browserslist configuration; it is never left without targets.
- Babel removes TypeScript types without checking them: type errors are caught by a separate `tsc --noEmit` step, never by the Babel build.
- Each TypeScript file compiles on its own: type-only imports and exports use `import type` and `export type`, and `export =` and `import =` are not used.
- Plugins apply before presets, plugins from first to last and presets from last to first; the plugin whose transform must apply first is listed first.
