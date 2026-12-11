# Technology: uv

Constraints for Python projects that uv manages:
- The repository includes `uv.lock`, and every automated install (CI, containers, scripts) runs `uv sync --locked`.
- What the code needs at runtime is declared in `dependencies` under `[project]` in `pyproject.toml`; tools for development and tests belong to the `dev` group of `[dependency-groups]`; a production install runs `uv sync --no-dev`.
- Only `uv add` and `uv remove` change the dependencies; neither `pip install` nor `uv pip install` installs anything into the project environment.
- `requires-python` is declared in `pyproject.toml`, and the version that `.python-version` pins meets it.
- `[tool.uv.workspace]` lists every workspace member in `members`; a member depending on another names it in `[tool.uv.sources]` with `workspace = true`.
