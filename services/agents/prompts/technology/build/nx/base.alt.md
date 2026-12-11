# Technology: Nx

Constraints for work in an Nx workspace:
- Every task goes through Nx (`nx run <project>:<target>`, `nx run-many`, `nx affected`); the underlying tool is never launched by hand from inside a project folder.
- A target that consumes what its dependency projects produce lists `dependsOn` with a `^` entry (`^build`).
- A target with caching lists in `outputs` every file it writes and in `inputs` everything its result depends on; a target with a non-deterministic result has `cache` set to false.
- One project reaches another only through the entry point the other exposes, never by a path into its internals; the tag rules of `@nx/enforce-module-boundaries` are respected.
