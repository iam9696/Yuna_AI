# Technology: Turborepo

Constraints for work in a Turborepo monorepo:
- Tasks are declared under `tasks` in `turbo.json`; the `pipeline` key is not used (Turborepo 2).
- A task that needs its internal dependencies built first declares `dependsOn` with the `^` prefix (`^build`).
- A task that writes files lists them in `outputs`; files outside `outputs` are not restored on a cache hit.
- Every environment variable a task reads is listed in its `env` or in `globalEnv`; under strict mode, the default in Turborepo 2, an undeclared variable does not reach the task.
- Each task names a script that the packages define in their `package.json`; `turbo` runs that script in each package.
