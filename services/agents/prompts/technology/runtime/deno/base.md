# Technology: Deno

Constraints for programs run on Deno 2:
- Each run command grants only the permissions the program uses, scoped to the hosts and paths it touches; `-A` and `--allow-all` are not used.
- npm packages are imported with `npm:`, JSR packages with `jsr:` or through the `imports` map of `deno.json`, and Node built-in modules with the `node:` prefix.
- A local import carries the full file extension.
- `deno run` executes without checking types: a `deno check` step type-checks the sources.
- `deno.lock` is committed, and CI runs with `--frozen`.
