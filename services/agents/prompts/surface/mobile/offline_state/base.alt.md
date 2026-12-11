# Surface: Offline State

What a mobile app does while it has no network, or loses it midway.

Responsibilities:
- When a request fails for want of a connection, the screen says so in text and offers a retry control. A spinner that never ends or an empty list never takes the place of that message.
- What was already loaded can still be read offline; a refresh that fails leaves it in place.
- An action that requires the network is queued and marked pending until it goes out, or disabled with the reason on screen. The user is always told when an action does not go through.
- Each automatic retry waits longer than the previous one, plus a random jitter.

Boundary:
- Every queued action holds an identifier the receiving side uses to apply it only once; resending it after reconnecting never produces a duplicate.
