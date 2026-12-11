# Technology: Bash

Constraints for Bash scripts:
- Each script starts with a Bash shebang, `#!/usr/bin/env bash` or `#!/bin/bash`.
- Every variable expansion and command substitution is double-quoted (`"$var"`, `"$(cmd)"`), and arguments are passed on as `"$@"`, never as an unquoted `$*` or `$@`.
- A list of arguments or file names is held in an array and expanded as `"${arr[@]}"`, never kept in a space-separated string.
- Tests use `[[ … ]]` and command substitution uses `$( … )`; `test`, `[ … ]` and backticks are not used.
- The variables of a function are declared `local`.
- The script sets `set -o pipefail` before its first pipeline.
