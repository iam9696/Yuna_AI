# Technology: Azure

Constraints for code and definitions that run on or call Microsoft Azure:
- SDK clients authenticate with a credential from `@azure/identity`, `DefaultAzureCredential` or a managed identity where the code runs on Azure; no account key or connection string that carries a key is written in code or committed configuration.
- Role assignments give an application the narrowest built-in role on the narrowest scope it needs, such as Storage Blob Data Reader on one storage account; Owner and Contributor are not assigned to an application.
- Storage accounts keep anonymous blob access disallowed; private blobs are shared through a user delegation SAS with an expiry.
- Azure Functions written in Node.js use the v4 programming model: each function is registered in code with `app.http`, `app.timer` and their kin from `@azure/functions`, with no `function.json` files.
- A long-running operation started with a `begin*` method is awaited through its poller, with `pollUntilDone`, before its result is used.
