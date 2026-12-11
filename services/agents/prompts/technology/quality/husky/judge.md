# Technology: Husky review

A Husky setup is defective when:
- the `prepare` script does not run `husky`, or runs `husky install`;
- a file in `.husky/` is not named after a Git hook, or starts with a shebang line or sources `husky.sh`;
- a hook exits zero when its check fails, or discards the exit code of a command it runs;
- an install with `HUSKY=0`, in CI or in a container, fails, or a build or CI step depends on a hook having run.
