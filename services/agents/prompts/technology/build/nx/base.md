# Technology: Nx

Constraints for work inside an Nx workspace:
- Tasks are invoked through Nx (`nx run <project>:<target>`, `nx run-many`, `nx affected`), never by calling the underlying tool directly inside a project folder.
- A target that needs the outputs of the projects it depends on declares `dependsOn` with the `^` prefix (`^build`).
- A cached target declares `outputs` covering every file it writes and `inputs` covering everything that changes its result; a target whose result is not deterministic sets `cache` to false.
- A project imports another only through the entry point that project exposes, never through a path inside it; the tag constraints of `@nx/enforce-module-boundaries` hold.
