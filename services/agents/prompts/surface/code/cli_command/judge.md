# Surface: CLI Command review

A command-line command is defective when:
- it exits with status zero after a failure, or with a non-zero status after a success;
- its standard output carries progress, warnings or errors, or its result is written to standard error;
- a short option is longer than one character after one hyphen, a long option is not introduced by two hyphens, or an operand after the first `--` is read as an option;
- it prompts when standard input is not a terminal, or a value it prompts for cannot be given as an option or an argument;
- an action that destroys data or cannot be undone runs without confirmation in a terminal, or without an explicit option outside one;
- it writes colour or formatting codes to something that is not a terminal, or while `NO_COLOR` is set to a non-empty value.
