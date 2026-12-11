# Technology: ws review

Code that uses the ws WebSocket library is defective when:
- the server accepts connections without authenticating the request in the `upgrade` handler before `handleUpgrade`, or keeps the socket of a failed request open;
- a `WebSocket` or the `WebSocketServer` has no `error` listener;
- the server has no heartbeat that pings clients and terminates those that did not answer;
- it calls `send` on a socket without checking that its `readyState` is `WebSocket.OPEN`;
- a `message` handler treats `data` as a string without decoding it, or ignores `isBinary` where text and binary messages differ;
- the server leaves `maxPayload` at the 100 MiB default.
