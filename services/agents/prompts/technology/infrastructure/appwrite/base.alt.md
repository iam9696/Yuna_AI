# Technology: Appwrite

Constraints for code built on an Appwrite backend:
- Code running in the browser or the app works through the client SDK and the user's session; the server SDK and every API key stay on the server.
- `Role.user`, `Role.team` and `Role.users` are the roles that receive write, update and delete permissions; `Role.any` receives only reads of public data.
- A permission placed on one document applies only while its collection has document security enabled; with it disabled, the collection's permissions are the only ones in force.
- Creating a document or a file uses `ID.unique()`, except where the work declares a fixed ID for it.
- The `Query` helpers (`Query.equal`, `Query.orderDesc`, `Query.limit` and the others) build every filter, order and limit; query strings are never hand-written.