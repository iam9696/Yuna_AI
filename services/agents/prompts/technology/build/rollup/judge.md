# Technology: Rollup review

A Rollup setup is defective when:
- the config file uses `import` or `export` but is neither `.mjs` nor `.js` under `"type": "module"`, or is TypeScript and loads without `--configPlugin`;
- a bare import meant for the bundle has no node-resolve plugin to resolve it, a CommonJS package has no commonjs plugin, or the plugin used is not among the dependencies the DATOS DE LA CORRIDA block declares;
- a peer dependency is missing from `external` or ends up inside the bundle;
- an output has no `format`, or an `iife` or `umd` output with exports has no `name`.
