# Surface: Infrastructure as Code

The committed definitions from which the environments the application runs on are created and changed.

Responsibilities:
- Every resource the application needs is declared in the definitions; none exists only through a manual change.
- One set of definitions serves every environment; what differs between environments is passed as parameters, not as copied definitions.
- The versions of the tool and of every provider or module the definitions use are pinned, and the lock of those versions is committed.

Boundary:
- No secret value is written in the definitions or their variable files; secrets are read from a secret store when the definitions are applied.
- The record of deployed resources is kept in a shared remote store with locking and is never committed.
