# Surface: File Association

The document types a desktop application says it can open, and what it does with the files the system passes to it.

Responsibilities:
- The declared document types, each by its standard type identifier, are exactly the ones the application opens: none it opens is missing and none it cannot open is claimed.
- A file the system passes over, whether at launch or with the application already running, opens just as it would from within the application.
- A file it cannot read gets a message naming that file and why it cannot be opened.

Boundary:
- The default application for a type belongs to the user's choice: the application does not set itself as the default handler unless the user chooses it.
