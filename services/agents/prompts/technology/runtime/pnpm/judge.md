# Technology: pnpm review

A pnpm setup is defective when:
- `pnpm-lock.yaml` is not committed, or CI installs without `--frozen-lockfile`;
- a package imports something its own `package.json` does not declare;
- a dependency needs its install script and `onlyBuiltDependencies` does not list it;
- a workspace package is missing from `pnpm-workspace.yaml`, or depends on another package of the same workspace without the `workspace:` protocol.
