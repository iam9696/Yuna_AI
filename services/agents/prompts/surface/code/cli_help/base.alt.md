# Surface: CLI Help

What a command prints to explain how it is invoked, together with the line that states its version.

Responsibilities:
- Given `-h` or `--help`, the command writes the help to standard output and ends with exit status zero.
- Given `--version`, the command writes its program name and version to standard output and ends with exit status zero.
- The first part of the help is a usage line in utility notation: square brackets around optional parts, a vertical bar between mutually exclusive parts, an ellipsis after repeatable parts.
- Every option and subcommand the command accepts appears in the help with a one-line description, and nothing the command does not accept appears there.

Boundary:
- When `-h`, `--help` or `--version` is present, the other options and arguments are ignored and the command's normal action does not happen.
