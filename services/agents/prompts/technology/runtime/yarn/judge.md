# Technology: Yarn review

A Yarn setup is defective when:
- `package.json` has no `packageManager` field naming Yarn with an exact version;
- `yarn.lock` is not committed, or an automated install runs without `--immutable`;
- Yarn settings are written to `.npmrc` or `.yarnrc` instead of `.yarnrc.yml`;
- a package imports something its own `package.json` does not declare;
- a script reaches a binary through a path into `node_modules`, installs a tool globally or fetches it with `npx` instead of `yarn dlx`;
- a workspace is missing from the `workspaces` field of the root `package.json`, or depends on another workspace without the `workspace:` protocol.
