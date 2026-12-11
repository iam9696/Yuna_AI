# Technology: Firebase review

Code that uses Firebase is defective when:
- web code calls the namespaced `firebase.*` API or imports a compat package;
- a Firestore or Cloud Storage rule allows a read or write with `if true`, with a time limit as its only condition, or with no condition on `request.auth` or the data;
- the Admin SDK or a service account credential appears in code served to a browser or shipped in an app;
- a Firestore query needs a composite index that `firestore.indexes.json` does not declare;
- an `onSnapshot` or `onAuthStateChanged` listener outlives the component or task that added it.
