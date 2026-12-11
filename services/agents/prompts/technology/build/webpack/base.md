# Technology: webpack

Constraints for code bundled with webpack 5:
- Every build sets `mode` to `production` or `development`; none relies on the default.
- Browser code imports no Node built-in module: webpack 5 does not polyfill them, and `resolve.fallback` maps only to a polyfill package that the DATOS DE LA CORRIDA block lists.
- Images, fonts and other static files go through asset modules (`asset/resource`, `asset/inline`, `asset/source` or `asset`), not through `file-loader`, `url-loader` or `raw-loader`.
- The loaders of a rule are listed in reverse order of application: the last loader in `use` runs first.
- Browser code reads build-time values only through identifiers that `DefinePlugin` replaces; it reads no `process.env` value other than `NODE_ENV`.
- Production output file names carry `[contenthash]`.
