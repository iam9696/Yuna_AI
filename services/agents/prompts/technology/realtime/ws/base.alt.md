# Technology: ws

Constraints for code built on the ws WebSocket library:
- `WebSocketServer` runs with `noServer`; the `upgrade` handler of the HTTP server checks who is connecting and destroys the socket when the check fails, all before `handleUpgrade` is called.
- No `WebSocket` and no `WebSocketServer` is left without a listener for `error`.
- At a fixed interval the server pings each client, flags it alive when its `pong` arrives, and terminates any client that left the last ping unanswered.
- `send` is called only on a socket whose `readyState` equals `WebSocket.OPEN`.
- In ws 8 the `message` handler receives `(data, isBinary)`; `data` is a `Buffer`, and text is decoded on purpose before being treated as a string.
- `maxPayload` on the server holds the size of the biggest message the application accepts, not the 100 MiB default.
