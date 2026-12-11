# Technology: Redis

Constraints for code that keeps and passes data through Redis:
- Keys are listed with `SCAN`, using `MATCH` and `COUNT`; no code calls `KEYS`.
- A key with a lifetime gets it in the very command that writes it, `SET` with `EX` or `PX`; there is no `SET` and then a separate `EXPIRE`.
- A write that depends on a value just read is atomic: a Lua script or function, or `WATCH` with `MULTI` and `EXEC`, never a `GET` and then an independent `SET`.
- Locks are acquired with `SET key token NX PX ttl`, `token` being a random value owned by the holder, and released by a script that deletes the key only if it still carries that token.
- Channel subscriptions get a dedicated connection; the connection used for other commands is never put in subscribed mode.
- Messages that cannot be lost travel on a stream read by a consumer group (`XADD`, `XREADGROUP`, `XACK`); Pub/Sub is kept for messages a disconnected subscriber can miss.
