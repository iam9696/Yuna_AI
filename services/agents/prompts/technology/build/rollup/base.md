# Technology: Rollup

Constraints for bundles built with Rollup:
- A config file written with `import` and `export` is an ES module: `rollup.config.mjs`, or `rollup.config.js` under `"type": "module"`; a TypeScript config file loads with `--configPlugin` (Rollup 3 and later).
- Bare imports to bundle resolve through the node-resolve plugin, and CommonJS packages through the commonjs plugin, both among the dependencies the DATOS DE LA CORRIDA block declares; without them, Rollup leaves the import external.
- The packages the consumer provides (`peerDependencies`) are listed in `external` and stay out of the bundle.
- Every output declares `format`; an `iife` or `umd` output with exports also declares `name`.
