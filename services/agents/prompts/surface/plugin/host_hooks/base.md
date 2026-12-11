# Surface: Host Hooks

The points where a host application calls the handlers that extensions register, and the values those handlers observe or change.

Responsibilities:
- Each hook is documented with when it fires, the arguments it passes and what a handler may return or change.
- A hook that lets handlers change a value passes it through the handlers in order, each one receiving what the previous one returned and returning a value of the same shape; a hook that only notifies ignores what handlers return.
- Handlers run in a defined order: by declared priority, then by the order in which they were registered.
- Every registration gives the extension a way to remove its handler.

Boundary:
- A handler that fails does not stop the host or the other handlers, and the failure is reported with the extension it came from.
