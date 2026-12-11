# Technology: Socket.IO review

Code that uses Socket.IO is defective when:
- credentials are not sent in the client's `auth` option and checked in an `io.use` middleware, or an event is handled before that check;
- a message for a group of clients is sent by looping over sockets, or to a room the server did not build with `socket.join`;
- an emit whose result the sender needs has no acknowledgement with a timeout, or the timeout error is not handled;
- a server reached from another origin does not list the allowed origins in its `cors` option;
- the client and the server are not both on Socket.IO 4, or their major versions differ;
- a socket listener outlives the component that registered it, or is registered again on each render or reconnection;
- the application emits a reserved event name.
