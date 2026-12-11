# Surface: Dependency Manifest

The manifest listing the packages the project depends on, together with the lockfile that fixes the versions they resolve to.

Responsibilities:
- What is needed only for building, testing or checking is declared separately from what the application needs at run time.
- The package manager produces the lockfile, and it is committed alongside the manifest; nobody writes or edits it by hand.
- One package manager serves the repository, and its lockfile is the only one present.

Boundary:
- Every package and version comes from the list in the DATOS DE LA CORRIDA block; no package or version outside that list is declared.
