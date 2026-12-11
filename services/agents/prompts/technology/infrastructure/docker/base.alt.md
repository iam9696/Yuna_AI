# Technology: Docker

Constraints for writing Dockerfiles:
- `CMD` and `ENTRYPOINT` are written in exec form, as a JSON array like `["node", "server.js"]`, never in shell form.
- Copying the dependency manifests and the lockfile, and installing the dependencies, comes before copying the rest of the source.
- One `RUN` instruction holds both `apt-get update` and `apt-get install`, names each package explicitly and removes `/var/lib/apt/lists` before it ends.
- `COPY` brings in local files; `ADD` appears only to fetch a remote source or unpack a local archive.
- Every `WORKDIR` is an absolute path, and no `RUN` uses `cd` to change directory.
