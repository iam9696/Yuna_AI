# Technology: Appwrite

Constraints for code that uses Appwrite as its backend:
- Browser and app code uses the client SDK with the user's session; the server SDK and API keys are used only on the server.
- Write, update and delete permissions are granted to `Role.user`, `Role.team` or `Role.users`; `Role.any` is granted only to reads of public data.
- Permissions set on a single document take effect only when document security is enabled on its collection; with it off, only the collection's permissions apply.
- New documents and files are created with `ID.unique()` unless the work declares a fixed ID for them.
- Filters, ordering and limits are built with the `Query` helpers (`Query.equal`, `Query.orderDesc`, `Query.limit` and the rest); no query string is written by hand.