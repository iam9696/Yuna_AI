# Technology: Pusher Channels

Constraints for code that uses Pusher Channels:
- Data meant only for some users travels on `private-` or `presence-` channels; a public channel carries only data anyone may read.
- The server's channel authorization endpoint signs a subscription only after checking that the authenticated user may join that channel.
- Client events are named with the `client-` prefix and triggered only on private or presence channels, once the subscription has succeeded.
- An event payload stays within 10 KB; larger data is fetched from the server by the receiver.
- When the server broadcasts the result of an action a client made, it excludes that client by passing its `socket_id`.
- A component that binds events unbinds them, and unsubscribes from the channels it no longer needs, when it ends.
