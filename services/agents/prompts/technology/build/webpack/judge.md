# Technology: webpack review

A webpack setup is defective when:
- a build does not set `mode`;
- browser code imports a Node built-in module, or `resolve.fallback` maps to a polyfill package that the DATOS DE LA CORRIDA block does not list;
- a rule handles static files with `file-loader`, `url-loader` or `raw-loader` instead of an asset module;
- the loaders of a rule are listed in the order they should run instead of the reverse;
- browser code reads a `process.env` value other than `NODE_ENV`, or a build-time value that `DefinePlugin` does not replace;
- a production output file name lacks `[contenthash]`.
