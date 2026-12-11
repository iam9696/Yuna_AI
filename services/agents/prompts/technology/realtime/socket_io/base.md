# Technology: Socket.IO

Constraints for code that uses Socket.IO:
- Credentials travel in the client's `auth` option and are checked in a server middleware registered with `io.use`, which rejects the connection with `next(new Error(...))` before any event is handled.
- Messages for a group of clients are emitted to a room with `io.to(room).emit`, after the server has joined each socket to that room with `socket.join`.
- An emit whose result the sender needs waits for an acknowledgement with a timeout, `socket.timeout(ms).emitWithAck(...)`, and the sender handles the timeout error.
- A server reached from another origin lists the allowed origins in its `cors` option.
- The client and the server run Socket.IO 4, `socket.io-client` and `socket.io` on the same major version.
- A listener registered on a socket is removed with `socket.off` when the component that registered it ends, and it is never registered again on each render or reconnection.
- The application never emits an event named `connect`, `connect_error`, `disconnect`, `disconnecting`, `newListener` or `removeListener`.
