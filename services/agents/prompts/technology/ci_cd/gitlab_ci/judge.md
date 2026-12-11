# Technology: GitLab CI/CD review

A GitLab CI/CD pipeline is defective when:
- it is not defined in `.gitlab-ci.yml` at the repository root, or a job lacks a `script`, or a job's `stage` is missing from `stages`;
- a job uses `only` or `except`, or combines them with `rules`;
- a secret is written in `.gitlab-ci.yml`;
- a later job reads files that an earlier job passes only through `cache`, or a job fails when the cache is absent;
- a check job sets `allow_failure` or swallows its exit code.
