# Technology: Redis

Constraints for code that stores and exchanges data through Redis:
- The keyspace is walked with `SCAN` and its `MATCH` and `COUNT` options; `KEYS` is never called.
- A key that must expire is written with its expiry in the same command, `SET` with `EX` or `PX`; `SET` followed by a separate `EXPIRE` is not used.
- A change computed from a value just read runs atomically, in a Lua script or function, or under `WATCH` with `MULTI` and `EXEC`; a `GET` followed by a separate `SET` does not.
- A lock is taken with `SET key token NX PX ttl`, where `token` is a random value of its holder, and is released by a script that deletes the key only while it still holds that token.
- Subscribing to channels uses a connection of its own; the connection that runs other commands never enters subscribed mode.
- A message that must not be lost goes through a stream with a consumer group (`XADD`, `XREADGROUP`, `XACK`); Pub/Sub carries only messages a disconnected subscriber may miss.
