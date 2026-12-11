# Technology: dotenv

Constraints for configuration that dotenv loads:
- No commit includes the `.env` file: it is listed in `.gitignore`.
- No module reads `process.env` before dotenv has loaded; with ESM, the entry file starts its imports with `import 'dotenv/config'`.
- What the process environment already sets wins over `.env`: a set variable is not replaced, and `override` is not turned on.
- `process.env` returns only strings or `undefined`: a number or a boolean is converted and validated explicitly, and every read handles the key being absent.
- dotenv 17 writes a message to stdout on load: a process whose stdout carries data calls `config` with `quiet: true`.
