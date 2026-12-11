# Technology: Docker

Constraints for Dockerfiles:
- `CMD` and `ENTRYPOINT` use the exec form, a JSON array such as `["node", "server.js"]`; the shell form is not used for them.
- The dependency manifests and lockfile are copied and the dependencies installed before the rest of the source is copied.
- `apt-get update` and `apt-get install` run in the same `RUN` instruction, with the packages listed explicitly and `/var/lib/apt/lists` removed in that same instruction.
- Local files are copied with `COPY`; `ADD` is used only to fetch a remote source or to extract a local archive.
- `WORKDIR` sets an absolute path, and no `RUN` changes directory with `cd`.
