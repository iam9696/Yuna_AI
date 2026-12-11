# Technology: GitLab CI/CD

Constraints for pipelines run by GitLab CI/CD:
- `.gitlab-ci.yml` at the root of the repository defines the pipeline; no job lacks a `script`, and each job's `stage` is one of those listed in `stages`.
- `rules` decides when a job runs; `only` and `except` stay out, and a job never combines them with `rules`.
- A secret is kept in a masked CI/CD variable of the project settings and never written in `.gitlab-ci.yml`, which holds only configuration that is not sensitive.
- What a later job reads is handed over as `artifacts`; `cache` keeps only dependencies that can be fetched again, and every job works with the cache absent.
- When a check job finds a failure, the job fails: it has no `allow_failure` and keeps its exit code.
