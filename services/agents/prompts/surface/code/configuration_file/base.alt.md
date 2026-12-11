# Surface: Configuration File

The file from which a tool or a library takes its settings, together with the code that reads it.

Responsibilities:
- Loading the file validates it: a key the code does not know, or a value of the wrong type, halts the load with an error naming the file, the key and the expected value.
- One fixed order decides which value applies, from highest to lowest: command-line options, environment variables, the project's file, the user's file, the system-wide file.
- Each key has its default value written in a single place, and the file's documentation gives that same default.
- When a key is renamed or removed, the old key still works and warns with the name of its replacement for at least one minor release, and only a major release removes it.

Boundary:
- No credential lives in a configuration file that is committed or shipped; the file at most says where the credential is read from.
