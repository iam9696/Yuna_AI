# Surface: File Association

The document types a desktop application declares it opens, and how it handles the files the system hands to it.

Responsibilities:
- Declare, by their standard type identifiers, exactly the document types the application opens: every type it opens and none it cannot.
- Open a file the system hands over, at launch or while the application is running, as if the user had opened it from within the application.
- Answer a file it cannot read with a message that names the file and the reason it cannot be opened.

Boundary:
- Which application opens a type by default is the user's choice: the application never makes itself the default handler without the user choosing it.
