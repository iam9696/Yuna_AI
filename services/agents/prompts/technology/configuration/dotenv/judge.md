# Technology: dotenv review

A dotenv setup is defective when:
- the `.env` file is committed, or `.gitignore` does not list it;
- a module reads `process.env` before dotenv loads, or an ESM entry file imports something before `dotenv/config`;
- `override` is turned on, or the code expects `.env` to replace a variable already set in the environment;
- a value from `process.env` is used as a number or a boolean without explicit conversion, or a missing key is not handled where it is read;
- a process whose stdout carries data loads dotenv without `quiet: true`.
