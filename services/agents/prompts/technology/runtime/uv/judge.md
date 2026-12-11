# Technology: uv review

A project managed with uv is defective when:
- `uv.lock` is not committed, or an automated install runs `uv sync` without `--locked`;
- a runtime dependency is missing from `dependencies` of `[project]`, a development or test tool sits there instead of in the `dev` group of `[dependency-groups]`, or a production install runs without `--no-dev`;
- a script, CI step or container file installs into the project environment with `pip install` or `uv pip install`;
- `pyproject.toml` declares no `requires-python`, or `.python-version` pins an interpreter that does not satisfy it;
- a workspace member is missing from `members` of `[tool.uv.workspace]`, or depends on another member without `workspace = true` in `[tool.uv.sources]`.
