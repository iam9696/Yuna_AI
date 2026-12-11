# Technology: Pusher Channels

Constraints for code built on Pusher Channels:
- Anything only some users may receive goes over a `private-` or `presence-` channel; public channels hold only what anyone is allowed to read.
- The channel authorization endpoint on the server signs nothing until it has checked that the authenticated user is allowed on that channel.
- A client event carries the `client-` prefix and is sent only on a private or presence channel, after its subscription has succeeded.
- No event payload goes over 10 KB; the receiver asks the server for anything bigger.
- A server broadcast that relays a client's own action leaves that client out by passing its `socket_id`.
- When a component ends, it unbinds the events it bound and unsubscribes from the channels it no longer uses.
