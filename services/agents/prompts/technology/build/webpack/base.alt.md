# Technology: webpack

Constraints for code that webpack 5 bundles:
- Each build states its `mode`, `production` or `development`; no build is left on the default.
- No Node built-in module is imported by code for the browser: webpack 5 ships no polyfill for them, and a `resolve.fallback` entry points only to a polyfill package listed in the DATOS DE LA CORRIDA block.
- Static files such as images and fonts are handled by asset modules (`asset/resource`, `asset/inline`, `asset/source` or `asset`); `file-loader`, `url-loader` and `raw-loader` are not used.
- Loaders in a rule are written opposite to the order they run: the loader at the end of `use` is applied first.
- Code for the browser gets build-time values only from identifiers replaced by `DefinePlugin`; apart from `NODE_ENV`, it reads nothing from `process.env`.
- The file names of the production output include `[contenthash]`.
