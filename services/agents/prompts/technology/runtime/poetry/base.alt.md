# Technology: Poetry

Constraints for Python projects that Poetry 2 manages:
- The `[project]` table of `pyproject.toml` holds the project metadata and the runtime dependencies.
- The repository includes `poetry.lock`, which agrees with `pyproject.toml`, and `poetry check --lock` reports nothing.
- A tool needed only for development or tests is declared in a dependency group; a production install passes `--only main`.
- `poetry run` executes commands inside the project environment; `poetry shell` is not part of the core commands.
- `[build-system]` names `poetry-core` as the build backend, and its `build-backend` is `poetry.core.masonry.api`.
