# Technology: Husky

Constraints for Git hooks that Husky 9 manages:
- The `prepare` script runs `husky` to install the hooks; the `husky install` command does not appear.
- A hook is a file under `.husky/` whose name is the Git hook it serves, and it contains just its commands, without a shebang line or a `husky.sh` line.
- When a check run by a hook fails, the hook exits with a non-zero code, and no command inside it has its exit code discarded.
- An install with `HUSKY=0`, in CI or inside a container, succeeds; no build or CI step relies on any hook having run.
