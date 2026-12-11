# Technology: Rollup

Constraints for bundles that Rollup builds:
- A config file that uses `import` and `export` must load as an ES module: `rollup.config.mjs`, or `rollup.config.js` with `"type": "module"`; a config file in TypeScript needs `--configPlugin` (Rollup 3 and later).
- A bare import that belongs in the bundle is resolved by the node-resolve plugin, and a CommonJS package by the commonjs plugin, each one among the dependencies declared in the DATOS DE LA CORRIDA block; lacking them, Rollup keeps the import external.
- What the consumer installs itself (`peerDependencies`) appears in `external` and is never bundled.
- Each output states its `format`; an `iife` or `umd` output that exports values states a `name` too.
