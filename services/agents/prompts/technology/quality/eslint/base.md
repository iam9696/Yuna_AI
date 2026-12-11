# Technology: ESLint

Constraints for code linted with ESLint 9:
- The configuration is flat: `eslint.config.js` (or `.mjs`, `.cjs`) exports an array of configuration objects. No `.eslintrc` file is written.
- Globals, parser and parser options go under `languageOptions`; the eslintrc keys `env`, `root`, `overrides`, and a top-level `parser`, `parserOptions` or `globals`, are not used.
- Plugins are imported as modules and registered in `plugins` as an object keyed by namespace, never as an array of names.
- Ignored files are declared in an `ignores` key of `eslint.config`; no `.eslintignore` file is written.
- The code passes the project's ESLint configuration with zero errors.
