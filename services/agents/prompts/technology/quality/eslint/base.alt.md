# Technology: ESLint

Constraints for code that ESLint 9 lints:
- ESLint is set up with the flat configuration: `eslint.config.js` (or `.mjs`, `.cjs`) exports an array of configuration objects, and no `.eslintrc` file exists.
- `languageOptions` holds globals, the parser and its options; `env`, `root`, `overrides`, and `parser`, `parserOptions` or `globals` at the top level, all eslintrc keys, do not appear.
- Each plugin is imported as a module and given to `plugins` in an object whose keys are namespaces; `plugins` is never a list of names.
- The files to skip are listed in an `ignores` key inside `eslint.config`; there is no `.eslintignore` file.
- Linting the code with the project's ESLint configuration reports no error.
