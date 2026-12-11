# Surface: CLI Command

A command that a person or a script invokes from a terminal, with options and operands, and that reports its result through its output streams and its exit status.

Responsibilities:
- The command exits with status zero when it succeeds and with a non-zero status when it fails.
- The result goes to standard output; progress, warnings and errors go to standard error.
- A short option is one character after one hyphen, a long option is a word after two hyphens, and the first `--` ends the options: everything after it is an operand.
- The command prompts only when standard input is a terminal, and every value it can prompt for is also accepted as an option or an argument.

Boundary:
- An action that destroys data or cannot be undone asks for confirmation in a terminal, and otherwise proceeds only with an explicit option.
- Colour and other formatting codes are written only to a terminal, and never when the `NO_COLOR` environment variable is set to a non-empty value.
