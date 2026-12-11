# Technology: Docker Compose

Constraints for Compose files that Docker Compose runs:
- No top-level `version` key appears in the Compose file.
- When a service needs another to accept connections at its start, its `depends_on` names that service with `condition: service_healthy`; `depends_on` alone does no more than order container start.
- A service named with `condition: service_healthy` in any `depends_on` carries a `healthcheck`, its own or the one its image brings.
- What must survive the container is stored in a named volume, and each named volume that a service mounts appears under the top-level `volumes` key.
- One service reaches another by its service name and container port on the Compose network, never as `localhost` and never through a published host port.
- A `HOST:CONTAINER` port mapping is a quoted string, as in `"8080:80"`.
