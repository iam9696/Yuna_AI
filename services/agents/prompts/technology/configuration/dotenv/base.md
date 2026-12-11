# Technology: dotenv

Constraints for configuration loaded with dotenv:
- The `.env` file is never committed: `.gitignore` lists it.
- dotenv loads before any module reads `process.env`; in ESM, `import 'dotenv/config'` is the first import of the entry file.
- A variable already set in the process environment keeps its value: `.env` does not replace it, and `override` stays off.
- Every value read from `process.env` is a string or `undefined`: numbers and booleans are converted and checked explicitly, and a missing key is handled where it is read.
- dotenv 17 prints a line when it loads: where stdout carries data, `config` is called with `quiet: true`.
