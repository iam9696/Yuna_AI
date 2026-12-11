# Technology: Husky

Constraints for Git hooks managed by Husky 9:
- Husky installs through the `prepare` script with the command `husky`; `husky install` is not used.
- Each hook is a file in `.husky/` named after the Git hook it runs, holding only the commands: no shebang line and no `husky.sh` line.
- A hook that checks the work exits non-zero when the check fails, and keeps the exit code of every command it runs.
- Installs with `HUSKY=0`, in CI or in a container, still succeed; no build or CI step depends on a hook having run.
