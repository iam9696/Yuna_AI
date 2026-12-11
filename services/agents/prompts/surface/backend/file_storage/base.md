# Surface: File Storage

The place where files sent to the service are checked, kept and served back.

Responsibilities:
- The type of each received file is checked against an allow list by its content, not by its name or by the type the sender declares.
- A maximum file size is enforced where the file is received; a file over it is not stored.
- Stored files are kept where nothing executes or interprets them.
- Every download of a file that is not public checks the requester's access to that file, or goes through a link that expires.

Boundary:
- A stored file gets a name the system generates; the name the sender gave is kept only as metadata and never forms part of the storage path.
