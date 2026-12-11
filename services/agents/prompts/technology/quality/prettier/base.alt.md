# Technology: Prettier

Constraints for code that Prettier 3 formats:
- Each file under Prettier is already in the shape `prettier --write` would give it, and `prettier --check` reports nothing on it.
- A single Prettier configuration file holds the formatting options; no script or command adds a formatting option on the command line.
- `.prettierignore` leaves out generated and vendored files, and a `prettier-ignore` comment leaves out one node.
- The `plugins` option of the configuration is the only source of the plugins Prettier loads.
- Formatting is decided by Prettier only: every lint rule that formats is turned off, and Prettier never runs inside the linter as a rule.
