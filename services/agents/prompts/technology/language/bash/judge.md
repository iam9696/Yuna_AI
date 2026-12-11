# Technology: Bash review

A Bash script is defective when:
- its first line is not a Bash shebang;
- a variable expansion or command substitution is unquoted, or arguments are forwarded as `$*` or an unquoted `$@`;
- a list of arguments or file names is kept in a space-separated string instead of an array;
- a test uses `test` or `[ … ]`, or a command substitution uses backticks;
- a function assigns a variable it has not declared `local`;
- a pipeline runs before `set -o pipefail` is set.
