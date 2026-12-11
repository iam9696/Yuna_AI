# Technology: Bash

Constraints for Bash scripts:
- The first line of every script is a Bash shebang: `#!/usr/bin/env bash` or `#!/bin/bash`.
- Expansions and command substitutions always sit inside double quotes (`"$var"`, `"$(cmd)"`), and arguments are forwarded as `"$@"`; `$*` and `$@` never appear unquoted.
- Lists of arguments or file names live in arrays, expanded as `"${arr[@]}"`; no list is stored as a string joined by spaces.
- Use `[[ … ]]` for tests and `$( … )` for command substitution; `test`, `[ … ]` and backticks do not appear.
- Every variable inside a function is declared with `local`.
- `set -o pipefail` is set before the script's first pipeline.
