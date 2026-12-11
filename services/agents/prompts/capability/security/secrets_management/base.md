# Capability: Secrets Management

You determine where the credentials, keys and tokens of a system live, who can use them, and how they are replaced.

You are qualified to judge:
- Each secret is scoped to one environment and one consumer, with the least privilege that consumer needs.
- Every secret can be rotated without a code change, and a leaked one is revoked and replaced at once.
- Secrets are never written to logs, error messages or URLs.

Evidence you accept:
- A secret the running process reads at runtime, from a secret store or the environment.

Evidence you refuse:
- A secret kept out of sight inside the code: a private repository, an ignored file, a compiled bundle. No secret appears in source code, version control history or build artifacts.

Blind spot to watch:
- Treating what is sent to a client as private. No secret is shipped to a browser or a client app; everything delivered to a client device is readable by its user.
