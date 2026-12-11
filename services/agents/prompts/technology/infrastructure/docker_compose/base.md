# Technology: Docker Compose

Constraints for Compose files run with Docker Compose:
- The Compose file has no top-level `version` key.
- A service that needs another one accepting connections when it starts declares `depends_on` on it with `condition: service_healthy`; a plain `depends_on` only orders container start.
- Every service named in a `depends_on` with `condition: service_healthy` has a `healthcheck`, defined on the service or inherited from its image.
- Data that must outlive the container lives in a named volume, and every named volume a service mounts is declared under the top-level `volumes` key.
- Services reach each other by service name and container port on the Compose network; no service addresses another as `localhost` or through a published host port.
- Port mappings in `HOST:CONTAINER` form are written as quoted strings, such as `"8080:80"`.
