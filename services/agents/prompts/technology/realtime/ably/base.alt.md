# Technology: Ably

Constraints for code built on Ably:
- Clients in a browser or an app get Ably tokens through `authUrl` or `authCallback`, served by the server that issues them; only the server ever holds the API key.
- The capability inside every server-issued token covers just the channels and operations of that client; a token never allows every operation on every channel.
- The `clientId` of a client that enters presence or publishes as a user is set in the token by the server; a client never picks its own `clientId`.
- A page or process builds a single `Realtime` client and all its channels share it; components, requests and renders never build their own.
- In ably-js 2, publish, attach, presence and history give back promises to await; none of them takes a callback.
- When the component or task that subscribed ends, its listener goes away with `unsubscribe` and any channel it no longer uses is detached.
