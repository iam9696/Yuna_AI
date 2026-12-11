# Technology: GitLab CI/CD

Constraints for GitLab CI/CD pipelines:
- The pipeline is defined in `.gitlab-ci.yml` at the repository root; every job has a `script` and a `stage` that the `stages` list declares.
- When a job runs is decided with `rules`; `only` and `except` are not used, and never in the same job as `rules`.
- Secrets live in masked CI/CD variables of the project settings, never in `.gitlab-ci.yml`, which carries only non-sensitive configuration.
- Files that a later job needs pass as `artifacts`; `cache` holds only dependencies that can be downloaded again, and no job depends on the cache being present.
- A job that checks the work fails when the check fails: no `allow_failure`, no swallowed exit code.
