# Surface: Host Extension

The code of an extension that runs inside a host application and acts through the interface the host offers.

Responsibilities:
- Everything the extension registers with the host, such as commands, listeners, timers and views, is released when the extension is deactivated.
- An error inside a callback of the extension is caught there and reported through the host's notification or log channel; it does not stop the host or the other extensions.
- Every name the extension adds to a space shared with the host or with other extensions, such as commands, settings, storage keys and global names, carries the extension's own prefix.

Boundary:
- The extension uses only the extension interface the host publishes; it does not reach into the host's internals, private objects or undocumented behaviour.
