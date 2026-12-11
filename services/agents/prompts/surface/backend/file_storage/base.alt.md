# Surface: File Storage

Where the files sent to the service are checked, kept and handed back.

Responsibilities:
- Each received file has its type checked against an allow list by what it contains, never by its name or by the type the sender claims.
- A size limit is enforced at the point where the file arrives; a file that exceeds it is not kept.
- Files are stored in a place where nothing runs or interprets them.
- Each download of a non-public file verifies that the requester may access that file, or uses a link that expires.

Boundary:
- Each stored file is named by the system; the sender's file name survives only as metadata and never enters the storage path.
