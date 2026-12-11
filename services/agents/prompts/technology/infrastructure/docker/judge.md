# Technology: Docker review

A Dockerfile is defective when:
- `CMD` or `ENTRYPOINT` is written in shell form instead of a JSON array;
- the whole source is copied before the dependency manifests and lockfile are copied and the dependencies installed;
- `apt-get update` runs in a different `RUN` from `apt-get install`, packages are not listed explicitly, or `/var/lib/apt/lists` is left in the layer;
- `ADD` copies a local file or folder that is not an archive to extract;
- a `WORKDIR` is relative, or a `RUN` changes directory with `cd`.
