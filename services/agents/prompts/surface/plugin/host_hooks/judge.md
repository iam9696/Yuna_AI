# Surface: Host Hooks review

A host's hooks are defective when:
- a hook is undocumented, or its documentation omits when it fires, the arguments it passes or what a handler may return or change;
- a hook that lets handlers change a value does not pass each handler what the previous one returned, or accepts a result of another shape, or a notifying hook acts on what handlers return;
- handlers run in an order other than declared priority and then registration order;
- a registration gives the extension no way to remove its handler;
- a failing handler stops the host or the other handlers, or its failure is reported without the extension it came from.
