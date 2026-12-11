# Surface: Host Extension

An extension's code running inside a host application, acting only by way of the interface that host provides.

Responsibilities:
- On deactivation, the extension releases everything it registered with the host: commands, listeners, timers, views and the like.
- An error raised in one of the extension's callbacks is caught in that callback and reported on the host's notification or log channel, and neither the host nor any other extension stops.
- Any name the extension places in a space it shares with the host or with other extensions, commands, settings, storage keys, global names, starts with the extension's own prefix.

Boundary:
- Only the extension interface published by the host is used; the host's internals, private objects and undocumented behaviour are left alone.
