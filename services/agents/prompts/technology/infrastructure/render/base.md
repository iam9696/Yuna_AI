# Technology: Render

Constraints for services deployed on Render:
- A web service listens on `0.0.0.0` at the port the `PORT` variable gives, never only on localhost.
- Services, databases and their settings are declared in a `render.yaml` Blueprint at the root of the repository.
- A secret in `render.yaml` is declared with `sync: false`, or with `generateValue: true`, and never with a `value`.
- A value that comes from another service or database of the Blueprint is taken with `fromService` or `fromDatabase`, never copied.
- Data that must survive a deploy or a restart is written under the `mountPath` of a persistent disk; the rest of the service's file system is ephemeral.
- A web service declares `healthCheckPath`, pointing at a route that answers a 2xx or 3xx only when the service is ready.
