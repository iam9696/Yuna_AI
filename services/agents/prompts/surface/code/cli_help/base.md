# Surface: CLI Help

The text a command prints to explain how to invoke it, and the line it prints to state its version.

Responsibilities:
- `-h` and `--help` print the help to standard output and exit with status zero.
- `--version` prints the program name and its version to standard output and exits with status zero.
- The help opens with a usage line in utility notation: optional parts in square brackets, mutually exclusive parts separated by a vertical bar, repeatable parts followed by an ellipsis.
- The help lists every option and subcommand the command accepts, each with a one-line description, and lists none that it does not accept.

Boundary:
- With `-h`, `--help` or `--version` present, the command ignores its other options and arguments and does not perform its normal action.
