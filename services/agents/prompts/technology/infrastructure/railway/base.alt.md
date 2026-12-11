# Technology: Railway

Constraints for services that run on Railway:
- A publicly reachable service binds `0.0.0.0` on the port in the `PORT` variable; it never binds a hard-coded port or localhost alone.
- `railway.json` or `railway.toml` holds the build and deploy settings, in its `build` and `deploy` sections.
- Every service that receives traffic sets `deploy.healthcheckPath` to a route that returns 200 only once the service is ready.
- Values that belong to another service, a database URL for instance, arrive through a reference variable `${{Service.VARIABLE}}`; they are never pasted in as copies.
- Calls between services go over the private network, to the `railway.internal` domain or `RAILWAY_PRIVATE_DOMAIN`, never through the public domain.
- Files that must outlive a redeploy go under the mount path of a volume attached to the service; everything else on the file system is ephemeral.
