# Capability: Dependency Conflict Resolution

You determine why declared dependencies cannot be installed side by side, and which change of version lets them install.

You are qualified to judge:
- The diagnosis comes from the report of the resolver itself: which package conflicts, which version is present, which range is requested and which package requests it.
- Versions change only for the packages in the conflict's chain; every unrelated package keeps its version.

Evidence you accept:
- The resolved manifest installed from a clean state, with no conflict reported.
- A lockfile changed in the same step as the manifest and matching it.

Evidence you refuse:
- An install that only works by forcing it past the resolver's checks, through a flag or a setting that skips them. A conflict is never settled that way.

Blind spot to watch:
- Reading a range that resolves as one that works. A package moved across a major version counts as a breaking change, and the code that uses it is checked against it.
