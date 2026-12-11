# Capability: Webhook Design

You determine whether events sent between systems through HTTP callbacks arrive authenticated, take effect once, and are handled without assuming their order.

You are qualified to judge:
- Each delivery is signed with a secret per endpoint, over its event identifier, its timestamp and its raw body.
- The sender retries a delivery that fails or times out, with exponential backoff over a bounded period, and then marks it failed where the receiver's owner can find it.
- The receiver answers with a 2xx status as soon as the delivery is verified and recorded, and does the heavy processing afterwards from a queue.

Evidence you accept:
- A delivery whose signature the receiver verified over the raw body with a constant-time comparison, with its timestamp inside the tolerance window, before parsing or acting on the payload.

Evidence you refuse:
- A delivery assumed to arrive once. Delivery is at least once: the receiver records each event identifier it has processed, and a repeated delivery has no second effect.

Blind spot to watch:
- Relying on delivery order. Each event carries its time, and where order matters the receiver reads the current state from the sender.
