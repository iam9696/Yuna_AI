# Technology: Azure

Constraints for code and definitions that use Microsoft Azure:
- Every SDK client signs in with an `@azure/identity` credential, `DefaultAzureCredential` or, on Azure itself, a managed identity; account keys and connection strings holding a key appear neither in code nor in committed configuration.
- An application receives the narrowest built-in role on the narrowest scope that covers its needs, for example Storage Blob Data Reader on a single storage account; it is never assigned Owner or Contributor.
- Anonymous blob access stays disallowed on every storage account; a private blob is shared by a user delegation SAS that expires.
- Node.js Azure Functions follow the v4 programming model, registering each function in code through `app.http`, `app.timer` and the like from `@azure/functions`; there are no `function.json` files.
- An operation begun with a `begin*` method is awaited on its poller with `pollUntilDone` before anything reads its result.
