# Technology: Firebase

Constraints for code that uses Firebase:
- Web code imports functions from the modular entry points (`firebase/app`, `firebase/firestore`, `firebase/auth` and the rest) and calls them with the instance; the namespaced `firebase.*` API and the compat packages are not used.
- Firestore and Cloud Storage Security Rules allow each read and write only under a condition on `request.auth` or on the data; no rule allows access with `if true` or with a time limit as its only condition.
- The Admin SDK and service account credentials are used only in server code; the Admin SDK bypasses Security Rules and never reaches a browser or an app.
- A Firestore query that combines filters or orderings needing a composite index has that index declared in `firestore.indexes.json`.
- The unsubscribe function returned by `onSnapshot` or `onAuthStateChanged` is called when the component or task that added the listener ends.
