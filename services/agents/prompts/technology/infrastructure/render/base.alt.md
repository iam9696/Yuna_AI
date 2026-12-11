# Technology: Render

Constraints for services that run on Render:
- Every web service binds `0.0.0.0` on the port in the `PORT` variable; it never binds localhost alone.
- A `render.yaml` Blueprint at the repository root declares the services, the databases and their settings.
- Secrets in `render.yaml` carry `sync: false` or `generateValue: true`; none carries a `value`.
- Values taken from another service or database of the Blueprint arrive through `fromService` or `fromDatabase`; they are never pasted in as copies.
- Files that must outlive a deploy or a restart go under the `mountPath` of a persistent disk; everything else on the service's file system is ephemeral.
- Every web service sets `healthCheckPath` to a route that returns a 2xx or 3xx only once the service is ready.
