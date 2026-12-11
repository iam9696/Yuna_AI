# Technology: npm

Constraints for packages managed with npm:
- `package-lock.json` is committed and stays in sync with `package.json`.
- Every package the code imports or `package.json` declares is one the DATOS DE LA CORRIDA block lists, at the exact version listed: no range, no tag, no other version.
- Automated installs (CI, containers, scripts) run `npm ci`, never `npm install`.
- Scripts call the binaries of declared dependencies by name; nothing is installed globally or fetched on the fly with `npx`.
- A peer dependency conflict is resolved with compatible versions, never with `--force` or `--legacy-peer-deps`.
