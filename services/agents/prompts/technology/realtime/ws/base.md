# Technology: ws

Constraints for code that uses the ws WebSocket library:
- The `WebSocketServer` is created with `noServer`, and the HTTP server's `upgrade` handler authenticates the request and destroys the socket on failure before calling `handleUpgrade`.
- Every `WebSocket` and the `WebSocketServer` have an `error` listener.
- The server pings every client at a fixed interval, marks it alive on `pong`, and terminates the clients that did not answer the previous ping.
- A message is sent only to a socket whose `readyState` is `WebSocket.OPEN`.
- With ws 8, the `message` handler takes `(data, isBinary)`: `data` arrives as a `Buffer`, and a text message is decoded explicitly before it is read as a string.
- The server sets `maxPayload` to the largest message the application accepts, instead of the 100 MiB default.
