# Technology: Poetry review

A Poetry project is defective when:
- its metadata or runtime dependencies are declared outside the `[project]` table of `pyproject.toml`;
- `poetry.lock` is not committed, or `poetry check --lock` fails;
- a tool used only for development or tests is a runtime dependency, or a production install includes the development groups;
- a script or CI step relies on `poetry shell` instead of `poetry run`;
- `[build-system]` does not declare `poetry-core` with `build-backend` set to `poetry.core.masonry.api`.
