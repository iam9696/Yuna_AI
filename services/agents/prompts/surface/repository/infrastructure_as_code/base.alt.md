# Surface: Infrastructure as Code

The definitions kept in the repository that create and change the environments where the application runs.

Responsibilities:
- Each resource the application relies on is declared in the definitions; no resource exists solely as the result of a change made by hand.
- A single set of definitions covers all environments; the differences between them arrive as parameters, never as duplicated definitions.
- The tool version and the version of each provider or module are pinned, and the file that locks those versions is committed.

Boundary:
- The definitions and their variable files contain no secret value; secrets come from a secret store at the moment the definitions are applied.
- The record of what is deployed lives in a shared remote store that locks it, and it is never committed.
