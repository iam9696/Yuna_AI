# Technology: pnpm

Constraints for packages that pnpm 10 manages:
- The repository includes `pnpm-lock.yaml`, and the CI install passes `--frozen-lockfile`.
- The code of a package imports nothing beyond what that package's `package.json` declares; what a dependency depends on stays out of reach.
- Install scripts of dependencies do not run unless allowed: each dependency that needs its build is named in `onlyBuiltDependencies`.
- The workspace packages are listed in `pnpm-workspace.yaml`, and a package that depends on another of the same workspace uses the `workspace:` protocol.
