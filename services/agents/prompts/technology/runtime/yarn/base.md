# Technology: Yarn

Constraints for packages managed with Yarn (the Berry line, not Yarn 1):
- `package.json` names Yarn and its exact version in the `packageManager` field.
- `yarn.lock` is committed, and automated installs (CI, containers, scripts) run `yarn install --immutable`.
- Yarn settings live in `.yarnrc.yml`; `.npmrc` and `.yarnrc` are not read.
- A package imports only what its own `package.json` declares.
- Scripts run the binaries of declared dependencies by name or with `yarn run`, never through a path into `node_modules`; one-off tools run with `yarn dlx`, and nothing is installed globally.
- The root `package.json` lists the workspaces in its `workspaces` field, and a workspace that depends on another uses the `workspace:` protocol.
