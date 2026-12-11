# Technology: Pusher Channels review

Code that uses Pusher Channels is defective when:
- data meant only for some users is published on a public channel;
- the authorization endpoint signs a subscription without checking that the authenticated user may join that channel;
- a client event lacks the `client-` prefix, is triggered on a public channel, or is triggered before the subscription has succeeded;
- an event payload exceeds 10 KB;
- a server broadcast that relays a client's own action does not pass that client's `socket_id`;
- a component leaves its bindings or subscriptions in place after it ends.
