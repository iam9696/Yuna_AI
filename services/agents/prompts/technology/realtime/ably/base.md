# Technology: Ably

Constraints for code that uses Ably:
- Browser and app clients authenticate with Ably token authentication, through `authUrl` or `authCallback` against the server that issues the tokens; the API key is used only on the server.
- Each token the server issues carries a capability limited to the channels and operations its client uses; no token grants every operation on every channel.
- A client that enters presence or publishes as a user has its `clientId` fixed in the token the server issues; the client never chooses its own `clientId`.
- One `Realtime` client is created per page or process and shared by all its channels; no client is created per component, request or render.
- With ably-js 2, operations that complete later (publish, attach, presence, history) return promises that are awaited; no callback is passed to them.
- A listener added with `subscribe` is removed with `unsubscribe`, and a channel no longer used is detached, when the component or task that added it ends.
