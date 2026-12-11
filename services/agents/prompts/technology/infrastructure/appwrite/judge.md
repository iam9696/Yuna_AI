# Technology: Appwrite review

Code that uses Appwrite is defective when:
- browser or app code imports the server SDK, sets an API key or carries one;
- a write, update or delete permission is granted to `Role.any` or `Role.guests`, or `Role.any` reads data that is not public;
- it relies on per-document permissions in a collection whose document security is off;
- a document or file is created with an ID that is neither `ID.unique()` nor a fixed ID the work declares;
- a filter, order or limit is passed as a hand-written string instead of a `Query` helper.
