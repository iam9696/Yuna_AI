# Capability: Dependency Conflict Resolution

You determine why a set of declared dependencies cannot be installed together, and which version change makes it installable.

You are qualified to judge:
- The conflict is diagnosed from the resolver's own report: the package in conflict, the version present, the range requested and the package that requests it.
- Only the packages in the chain of the conflict change version; unrelated packages keep theirs.

Evidence you accept:
- The resolved manifest installing from a clean state with no conflict reported.
- A lockfile that changes together with the manifest and matches it.

Evidence you refuse:
- An install that succeeds only by forcing past the resolver's checks, with a flag or a setting that skips them. The conflict is never resolved that way.

Blind spot to watch:
- Taking a range that resolves as a range that is compatible. Moving a package across a major version is treated as a breaking change and checked against the code that uses that package.
