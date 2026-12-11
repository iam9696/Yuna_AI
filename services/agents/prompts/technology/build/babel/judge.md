# Technology: Babel review

A Babel setup is defective when:
- project-wide options sit in a `.babelrc.*` file, or a `babel.config.*` file sits outside the project root;
- `@babel/preset-env` has neither a `targets` option nor a browserslist configuration;
- no `tsc --noEmit` step checks the types that the Babel build strips;
- a TypeScript file imports or exports a type without `import type` or `export type`, or uses `export =` or `import =`;
- a plugin or preset is listed in an order that applies a transform before the one it depends on.
