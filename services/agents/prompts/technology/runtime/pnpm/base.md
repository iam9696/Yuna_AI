# Technology: pnpm

Constraints for packages managed with pnpm 10:
- `pnpm-lock.yaml` is committed, and CI installs with `--frozen-lockfile`.
- A package imports only what its own `package.json` declares; a dependency of a dependency is not reachable from its code.
- pnpm runs no dependency's install scripts by default: a dependency whose build must run is listed in `onlyBuiltDependencies`.
- `pnpm-workspace.yaml` lists the workspace packages, and packages of the same workspace depend on each other with the `workspace:` protocol.
