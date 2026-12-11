# Technology: GitHub Actions

Constraints for workflows run by GitHub Actions:
- A workflow is one YAML file under `.github/workflows/` holding an `on` trigger and `jobs`; no job lacks `runs-on`.
- `actions/checkout` runs in a job before any step of that job reads a file of the repository.
- No `uses` goes without an explicit ref; an action from a third party is pinned to the full commit SHA, and none follows a branch.
- `permissions` for `GITHUB_TOKEN` is declared, with only the scopes the jobs need.
- A secret is read from the `secrets` context and is never written as a literal. A value from an untrusted event is passed to a `run` script as an `env` variable and is never expanded with `${{ }}` in the script text.
- When a check step fails, its job fails: the step has no `continue-on-error` and keeps its exit code.
