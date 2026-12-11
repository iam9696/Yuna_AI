# Surface: Webhook review

A webhook is defective when:
- an incoming delivery is processed without its signature being verified over the raw body, or the signature is compared in a way whose time depends on the content;
- an incoming delivery with a signed timestamp outside the tolerance window is accepted;
- a redelivered event is applied again;
- an outgoing delivery can reach an address on an internal or private network;
- a failed outgoing delivery is retried without limit, without a growing delay, or with a new event identifier;
- the response to a delivery waits for the work the event triggers.
