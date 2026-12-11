# Technology: npm

Constraints for packages that npm manages:
- The repository includes `package-lock.json`, and it always matches `package.json`.
- A package imported by the code or declared in `package.json` comes from the list of the DATOS DE LA CORRIDA block, with the exact version that list gives: never a range, a tag or a different version.
- An automated install, in CI, a container or a script, uses `npm ci` and never `npm install`.
- A script runs the binaries of the declared dependencies by their name; no global install, and no `npx` download at run time.
- Compatible versions settle a peer dependency conflict; `--force` and `--legacy-peer-deps` are never the answer.
