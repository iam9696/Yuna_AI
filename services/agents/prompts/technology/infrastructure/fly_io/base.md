# Technology: Fly.io

Constraints for apps deployed to Fly.io:
- The app listens on `0.0.0.0`, or on `::` for IPv6, never only on `localhost` or `127.0.0.1`.
- `internal_port` in `fly.toml` is the port the app listens on.
- Secrets are set with `fly secrets set`; the `[env]` section of `fly.toml` holds only non-sensitive values.
- Data that must survive a restart or a deploy is written to a Fly Volume mounted through `[mounts]`; the Machine's root file system is ephemeral.
- A volume is attached to one Machine and is not shared; an app with several Machines does not expect them to read the same volume data.
