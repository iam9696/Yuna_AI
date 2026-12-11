# Technology: uv

Constraints for Python projects managed with uv:
- `uv.lock` is committed, and automated installs (CI, containers, scripts) run `uv sync --locked`.
- Runtime dependencies go in `dependencies` of the `[project]` table of `pyproject.toml`; development and test tools go in the `dev` group of `[dependency-groups]`; production installs run `uv sync --no-dev`.
- Dependencies change only through `uv add` and `uv remove`; `pip install` and `uv pip install` never install into the project environment.
- `pyproject.toml` declares `requires-python`, and the interpreter pinned in `.python-version` satisfies it.
- Workspace members are listed in `members` of `[tool.uv.workspace]`; a member that depends on another declares it in `[tool.uv.sources]` with `workspace = true`.
