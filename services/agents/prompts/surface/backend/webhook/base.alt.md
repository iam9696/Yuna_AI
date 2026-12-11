# Surface: Webhook

The callbacks the service uses to take in events from other systems and to send its own events out to them.

Responsibilities:
- Before any processing, each incoming delivery has its signature checked over the raw body with the shared secret, by a constant-time comparison.
- An incoming delivery is refused when its signed timestamp lies outside the tolerance window.
- An event identifier is handled only once; when the same event arrives again it is acknowledged and not applied a second time.
- Outgoing deliveries are sent only to destination addresses verified not to point at internal or private networks.
- An outgoing delivery that fails is retried a limited number of times, each after a longer wait, always with the same event identifier.

Boundary:
- A delivery is acknowledged the moment it is verified and recorded; whatever work the event sets off runs after the response.
