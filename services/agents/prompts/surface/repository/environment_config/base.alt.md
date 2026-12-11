# Surface: Environment Configuration

The committed template listing the settings the application takes from its environment, separate from the file that carries the real values.

Responsibilities:
- The template in the repository contains names and placeholders, and never a real value.
- A setting name is made of uppercase letters, digits and underscores only, and its first character is not a digit.
- A single template covers all environments; the repository commits no file that groups values by the name of an environment.

Boundary:
- The file with the real values is listed in the version-control ignore rules and is never committed.
