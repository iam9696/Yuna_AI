# Technology: npm review

An npm setup is defective when:
- `package-lock.json` is not committed, or does not match `package.json`;
- the code imports, or `package.json` declares, a package that the DATOS DE LA CORRIDA block does not list, or declares a listed one with a range, a tag or a version other than the listed one;
- an automated install runs `npm install` instead of `npm ci`;
- a script installs a package globally, or runs `npx` with a package that `package.json` does not declare;
- an install, a script or `.npmrc` uses `--force` or `--legacy-peer-deps`.
