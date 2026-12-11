# Technology: Prettier review

A Prettier setup is defective when:
- `prettier --check` reports a file it covers;
- formatting options are spread over more than one configuration file, or a script passes a formatting option on the command line;
- a generated or vendored file is formatted instead of listed in `.prettierignore`, or code is left unformatted without `.prettierignore` or a `prettier-ignore` comment declaring it;
- a file needs a plugin that the `plugins` option does not list;
- a lint rule that formats is still enabled, or Prettier runs as a lint rule.
