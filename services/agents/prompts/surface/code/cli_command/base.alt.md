# Surface: CLI Command

A command invoked from a terminal by a person or a script, taking options and operands, whose outcome travels through its output streams and its exit status.

Responsibilities:
- Success ends with exit status zero; any failure ends with a status other than zero.
- Standard output carries the result alone; progress, warnings and errors are written to standard error.
- Short options are a single character after one hyphen, long options a word after two hyphens, and the first `--` closes the options: whatever follows it is an operand.
- A prompt appears only when standard input is a terminal, and any value the command can prompt for can also be given as an option or an argument.

Boundary:
- Before an action that destroys data or cannot be undone, the command asks for confirmation in a terminal; outside a terminal it goes ahead only with an explicit option.
- Colour and other formatting codes go only to a terminal, and none are written when the `NO_COLOR` environment variable holds a non-empty value.
