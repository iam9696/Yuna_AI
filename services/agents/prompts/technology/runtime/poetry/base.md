# Technology: Poetry

Constraints for Python projects managed with Poetry 2:
- Project metadata and runtime dependencies live in the `[project]` table of `pyproject.toml`.
- `poetry.lock` is committed and matches `pyproject.toml`: `poetry check --lock` passes.
- Tools used only for development and tests go in a dependency group, and production installs use `--only main`.
- Commands run in the project environment with `poetry run`; `poetry shell` is not a core command.
- The `[build-system]` table declares `poetry-core` as the build backend, with `build-backend` set to `poetry.core.masonry.api`.
