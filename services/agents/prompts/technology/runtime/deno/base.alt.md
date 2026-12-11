# Technology: Deno

Constraints for programs that Deno 2 runs:
- A run command gives the program no permission beyond what it uses, each one limited to the hosts and paths involved; neither `-A` nor `--allow-all` appears.
- An npm package is imported with `npm:`, a JSR package with `jsr:` or via the `imports` map in `deno.json`, and a Node built-in module with `node:` in front.
- Every local import names the file with its extension.
- Types are not checked by `deno run`: the sources go through a `deno check` step.
- The repository includes `deno.lock`, and the CI commands pass `--frozen`.
