# Surface: Host Extension review

A host extension is defective when:
- a command, listener, timer, view or other registration it makes with the host is still alive after it is deactivated;
- an error in one of its callbacks escapes that callback, goes unreported on the host's notification or log channel, or stops the host or another extension;
- a name it adds to a space shared with the host or with other extensions lacks the extension's own prefix;
- it reaches into the host's internals, private objects or undocumented behaviour instead of the extension interface the host publishes.
