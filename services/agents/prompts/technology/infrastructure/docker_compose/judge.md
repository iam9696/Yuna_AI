# Technology: Docker Compose review

A Compose file is defective when:
- it has a top-level `version` key;
- a service that needs another one accepting connections at startup depends on it with a plain `depends_on`, without `condition: service_healthy`;
- a service named with `condition: service_healthy` has no `healthcheck`, neither on the service nor from its image;
- data that must outlive the container is kept outside a named volume, or a named volume a service mounts is missing from the top-level `volumes` key;
- a service addresses another as `localhost` or through a published host port instead of its service name and container port;
- a `HOST:CONTAINER` port mapping is written unquoted.
