# Technology: Azure review

Code and definitions that use Microsoft Azure are defective when:
- an SDK client authenticates with an account key or a connection string that carries a key, or such a key is written in code or committed configuration;
- an application is assigned Owner or Contributor, or a role or scope wider than it needs;
- a storage account allows anonymous blob access, or a private blob is shared other than by a user delegation SAS with an expiry;
- a Node.js function app declares its functions in `function.json` files instead of registering them in code with the v4 programming model;
- the result of a `begin*` operation is used before its poller has completed with `pollUntilDone`.
