# Technology: Redis review

Code that uses Redis is defective when:
- it calls `KEYS` to list keys;
- a key that must expire gets its expiry from an `EXPIRE` separate from the `SET` that writes it;
- a value is read and the change computed from it is written with separate commands, outside a script and outside `WATCH` with `MULTI` and `EXEC`;
- a lock is taken without a random token of its holder, or released without checking that the key still holds that token;
- the connection that subscribes to channels is also used for other commands;
- a message that must not be lost is sent only through Pub/Sub.
