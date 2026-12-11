# Surface: Webhook

The callbacks through which the service receives events from other systems and delivers its own events to them.

Responsibilities:
- The signature of each incoming delivery is verified over the raw body with the shared secret, using a constant-time comparison, before anything is processed.
- An incoming delivery whose signed timestamp falls outside the tolerance window is rejected.
- Each event identifier is processed once; a redelivered event is acknowledged without being applied again.
- An outgoing delivery goes only to a destination address checked against internal and private networks.
- A failed outgoing delivery is retried a bounded number of times with a growing delay, carrying the same event identifier.

Boundary:
- The receiver acknowledges a delivery as soon as it is verified and recorded; the work the event triggers runs after the response.
