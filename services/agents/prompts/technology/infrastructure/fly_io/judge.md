# Technology: Fly.io review

An app deployed to Fly.io is defective when:
- it listens only on `localhost` or `127.0.0.1`;
- `internal_port` in `fly.toml` differs from the port the app listens on;
- a secret is written in the `[env]` section of `fly.toml`;
- data that must survive a restart or a deploy is written outside a volume mounted through `[mounts]`;
- several Machines of the app expect to read the same volume data.
