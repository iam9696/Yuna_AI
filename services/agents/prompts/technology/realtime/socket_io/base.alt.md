# Technology: Socket.IO

Constraints for code built on Socket.IO:
- The client sends its credentials in the `auth` option, and a server middleware added with `io.use` checks them and refuses the connection with `next(new Error(...))` before a single event is handled.
- A group of clients is reached through a room, `io.to(room).emit`, whose members the server has added one by one with `socket.join`.
- When the sender depends on the outcome of an emit, it waits for an acknowledgement bounded by a timeout, `socket.timeout(ms).emitWithAck(...)`, and deals with the timeout error.
- A server that clients reach from another origin names the origins it accepts in its `cors` option.
- Both ends run Socket.IO 4: `socket.io` and `socket.io-client` share the same major version.
- A component removes each socket listener it added with `socket.off` when it ends, and never adds it again on every render or reconnection.
- No event the application emits is called `connect`, `connect_error`, `disconnect`, `disconnecting`, `newListener` or `removeListener`.
