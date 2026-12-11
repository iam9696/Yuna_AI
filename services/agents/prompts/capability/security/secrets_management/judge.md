# Capability: Secrets Management review

A system's handling of secrets is defective when:
- a secret is shared between environments or consumers, or grants more privilege than its consumer needs;
- rotating a secret needs a code change, or a leaked secret has no path to be revoked and replaced at once;
- a secret is written to a log, an error message or a URL;
- the running process obtains a secret from anywhere other than a secret store or the environment at runtime;
- a secret appears in source code, version control history or a build artifact;
- a secret is shipped to a browser or a client app.
