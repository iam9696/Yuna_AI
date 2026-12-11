# Technology: Turborepo review

Work in a Turborepo monorepo is defective when:
- `turbo.json` declares tasks under `pipeline` instead of `tasks`;
- a task that needs its internal dependencies built first has no `^` entry in `dependsOn`;
- a task writes a file that its `outputs` does not list;
- a task reads an environment variable that neither its `env` nor `globalEnv` lists;
- a task in `turbo.json` names no script that the packages define in their `package.json`.
