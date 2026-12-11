# Surface: Configuration File review

A configuration file and its loading are defective when:
- an unknown key or a value of the wrong type is accepted, or stops the load without naming the file, the key and what was expected;
- the same setting coming from two sources resolves in an order other than command-line options, environment variables, the project's file, the user's file, the system-wide file;
- a key's default value is defined in more than one place, or the documentation states a different default;
- a renamed or removed key stops working in a release that is not major, or stops without a minor release that warned with its replacement;
- a committed or shipped configuration file holds a credential.
