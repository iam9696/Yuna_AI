# Technology: Prettier

Constraints for code formatted with Prettier 3:
- Every file Prettier covers is written as `prettier --write` leaves it: `prettier --check` passes on it.
- Formatting options live in one Prettier configuration file; scripts and commands pass no formatting option on the command line.
- Generated and vendored files are kept out through `.prettierignore`, and a single node through a `prettier-ignore` comment.
- Prettier loads only the plugins listed in the `plugins` option of its configuration.
- Prettier alone decides formatting: no lint rule that also formats stays enabled, and Prettier is not run as a lint rule.
