# Technology: Turborepo

Constraints for work inside a Turborepo monorepo:
- `turbo.json` declares its tasks under `tasks`; nothing goes under `pipeline` (Turborepo 2).
- A task that requires its internal dependencies to build before it lists a `^` entry in `dependsOn` (`^build`).
- Every file a task writes appears in its `outputs`; a cache hit restores nothing outside them.
- Each environment variable read by a task appears in that task's `env` or in `globalEnv`; strict mode, which Turborepo 2 applies by default, keeps undeclared variables away from the task.
- A task is named after a script defined in the `package.json` of the packages; `turbo` executes that script package by package.
