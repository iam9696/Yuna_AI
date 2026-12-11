# Technology: Deno review

A Deno program is defective when:
- a run command uses `-A` or `--allow-all`, or grants a permission the program does not use or does not scope it;
- an npm or JSR package is imported without `npm:` or `jsr:` and without an entry in the `imports` map, or a Node built-in module is imported without `node:`;
- a local import omits the file extension;
- no `deno check` step type-checks the sources;
- `deno.lock` is not committed, or CI runs without `--frozen`.
