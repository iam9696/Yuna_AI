# Surface: Host Hooks

The places where a host application invokes the handlers registered by extensions, together with the values those handlers observe or alter.

Responsibilities:
- The documentation of every hook states when it fires, which arguments it passes, and what a handler may return or alter.
- When a hook lets handlers alter a value, the value flows through the handlers in sequence, each getting the previous one's return and giving back a value of the same shape; a hook that only notifies discards what handlers return.
- The order in which handlers execute is fixed: declared priority first, registration order next.
- Each registration hands the extension a means of removing its handler.

Boundary:
- When a handler fails, the host and the remaining handlers carry on, and the failure is reported together with the extension that caused it.
