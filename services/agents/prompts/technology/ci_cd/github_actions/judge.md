# Technology: GitHub Actions review

A GitHub Actions workflow is defective when:
- it lives outside `.github/workflows/`, or lacks `on` or `jobs`, or a job lacks `runs-on`;
- a step reads repository files before `actions/checkout` has run in its job;
- a `uses` has no ref or points to a branch, or a third-party action is not pinned to a full-length commit SHA;
- it declares no `permissions` for `GITHUB_TOKEN`, or grants scopes its jobs do not use;
- a secret is written as a literal, or an untrusted event value is interpolated with `${{ }}` inside a `run` script;
- a check step sets `continue-on-error` or swallows its exit code.
