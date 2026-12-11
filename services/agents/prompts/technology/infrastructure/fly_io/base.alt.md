# Technology: Fly.io

Constraints for apps that run on Fly.io:
- The server binds to `0.0.0.0`, or to `::` for IPv6; binding only to `localhost` or `127.0.0.1` is not done.
- The port the app listens on is the one `internal_port` names in `fly.toml`.
- `fly secrets set` holds every secret; nothing sensitive goes in the `[env]` section of `fly.toml`.
- Whatever must outlast a restart or a deploy is stored on a Fly Volume that `[mounts]` attaches; the Machine's root file system does not persist.
- Each volume belongs to a single Machine and is never shared; with several Machines, none of them counts on reading the volume data of another.
