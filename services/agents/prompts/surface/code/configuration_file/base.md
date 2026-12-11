# Surface: Configuration File

The file a tool or a library reads its settings from, and the code that loads it.

Responsibilities:
- The file is checked when it is loaded: an unknown key or a value of the wrong type stops the load with an error that names the file, the key and what was expected.
- Settings resolve in one fixed order, highest first: command-line options, environment variables, the project's file, the user's file, the system-wide file.
- The default value of each key is defined in one place, and the documentation of the file states that same default.
- A key that is renamed or removed keeps working, with a warning that names its replacement, in at least one minor release before a major release drops it.

Boundary:
- A configuration file that is committed or shipped holds no credential; it can only say where the credential is read from.
