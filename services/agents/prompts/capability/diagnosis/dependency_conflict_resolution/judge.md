# Capability: Dependency Conflict Resolution review

A dependency conflict resolution is defective when:
- its diagnosis does not name the package in conflict, the version present, the range requested and the package that requests it, as the resolver reports them;
- a package outside the chain of the conflict changes version;
- the resolved manifest does not install from a clean state without a conflict;
- the manifest and the lockfile do not match, or one changes without the other;
- an install command, a script or a package manager setting forces the install past the resolver's checks;
- a package moves across a major version and the code that uses it is not checked against the change.
