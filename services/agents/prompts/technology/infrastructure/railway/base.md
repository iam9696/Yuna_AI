# Technology: Railway

Constraints for services deployed on Railway:
- A service that takes public traffic listens on `0.0.0.0` at the port the `PORT` variable gives, never on a fixed port or only on localhost.
- Build and deploy settings are declared in `railway.json` or `railway.toml`, under `build` and `deploy`.
- A service that takes traffic declares `deploy.healthcheckPath`, pointing at a route that answers 200 only when the service is ready.
- A value another service owns, such as a database URL, is taken with a reference variable of the form `${{Service.VARIABLE}}`, never copied by value.
- One service calls another over the private network, at its `railway.internal` domain or `RAILWAY_PRIVATE_DOMAIN`, not over its public domain.
- Data that must survive a redeploy is written under the mount path of a volume attached to the service; the rest of the file system is ephemeral.
