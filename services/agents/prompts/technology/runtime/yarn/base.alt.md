# Technology: Yarn

Constraints for packages that Yarn manages (the Berry line, not Yarn 1):
- The `packageManager` field of `package.json` names Yarn with its exact version.
- The repository includes `yarn.lock`, and every automated install (CI, containers, scripts) runs `yarn install --immutable`.
- `.yarnrc.yml` holds the Yarn settings; Yarn ignores `.npmrc` and `.yarnrc`.
- The code of a package imports nothing beyond what that package's `package.json` declares.
- A script calls the binary of a declared dependency by its name or through `yarn run`, never by a path inside `node_modules`; a one-off tool runs through `yarn dlx`, and no global install exists.
- The `workspaces` field of the root `package.json` lists the workspaces, and a workspace depending on another uses the `workspace:` protocol.
