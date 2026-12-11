# Technology: GitHub Actions

Constraints for GitHub Actions workflows:
- Each workflow is a YAML file in `.github/workflows/` with an `on` trigger and `jobs`; every job declares `runs-on`.
- A job that reads repository files runs `actions/checkout` before the first step that reads them.
- Every `uses` carries an explicit ref, and a third-party action is pinned to a full-length commit SHA; no action points to a branch.
- The workflow declares `permissions` for `GITHUB_TOKEN`, granting only the scopes its jobs use.
- Secrets come only from the `secrets` context, never as literals. An untrusted event value reaches a `run` script through `env`, never interpolated with `${{ }}` inside the script.
- A step that checks the work fails the job when the check fails: no `continue-on-error`, no swallowed exit code.
