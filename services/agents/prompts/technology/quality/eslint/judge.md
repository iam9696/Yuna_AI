# Technology: ESLint review

An ESLint setup is defective when:
- there is no `eslint.config` file, or a `.eslintrc` file is written;
- a configuration object uses `env`, `root`, `overrides`, or a top-level `parser`, `parserOptions` or `globals`, instead of `languageOptions`;
- `plugins` is an array of names instead of an object keyed by namespace;
- a `.eslintignore` file is written instead of an `ignores` key;
- linting the code with the project's ESLint configuration reports an error.
