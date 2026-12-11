# Technology: Firebase

Constraints for code built on Firebase:
- Web code uses the modular API, importing functions from `firebase/app`, `firebase/firestore`, `firebase/auth` and the other entry points and passing them the instance; neither the namespaced `firebase.*` API nor a compat package appears.
- Every read and write that Firestore and Cloud Storage Security Rules allow depends on a condition over `request.auth` or the data; `if true`, or a time limit standing alone, never grants access.
- Only server code uses the Admin SDK and service account credentials; the Admin SDK skips Security Rules and is never shipped to a browser or an app.
- Each Firestore query whose filters or orderings require a composite index finds that index declared in `firestore.indexes.json`.
- When the component or task that registered an `onSnapshot` or `onAuthStateChanged` listener ends, it calls the unsubscribe function the listener returned.
