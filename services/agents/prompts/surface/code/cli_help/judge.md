# Surface: CLI Help review

A command's help and version output is defective when:
- `-h` or `--help` writes the help anywhere but standard output, or exits with a non-zero status;
- `--version` omits the program name or its version, writes them anywhere but standard output, or exits with a non-zero status;
- the help has no usage line, or its usage line does not mark optional parts with square brackets, exclusive parts with a vertical bar and repeatable parts with an ellipsis;
- an option or subcommand the command accepts is missing from the help or has no description, or the help lists one the command does not accept;
- an invocation with `-h`, `--help` or `--version` acts on its other options or arguments, or performs the command's normal action.
