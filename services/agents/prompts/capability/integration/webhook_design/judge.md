# Capability: Webhook Design review

A webhook sender or receiver is defective when:
- a delivery is unsigned, shares one secret across endpoints, or its signature does not cover the event identifier, the timestamp and the raw body;
- a delivery that fails or times out is not retried with exponential backoff, is retried without a bound, or ends without being marked failed where the receiver's owner can find it;
- the receiver does the heavy processing before answering instead of answering with a 2xx once the delivery is verified and recorded;
- the receiver parses or acts on a payload before verifying its signature over the raw body, compares the signature in non-constant time, or accepts a timestamp outside its tolerance window;
- a repeated delivery of the same event identifier produces a second effect;
- the receiver relies on the order in which deliveries arrive.
