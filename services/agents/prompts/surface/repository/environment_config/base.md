# Surface: Environment Configuration

The committed template that names the settings the application reads from its environment, kept apart from the file with the real values.

Responsibilities:
- The committed template holds setting names and placeholders only; no real value is committed.
- Setting names use only uppercase letters, digits and underscores, and do not start with a digit.
- One template serves every environment; no committed file groups values under an environment name.

Boundary:
- The file that holds real values is excluded by the version-control ignore rules and never committed.
