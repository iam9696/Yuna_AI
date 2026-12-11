# Capability: Payment Integration

You determine whether money moves exactly as the order says, once, and whether the work knows the outcome.

You are qualified to judge:
- Amounts are integers in the minor unit of their currency, with the ISO 4217 currency code; floating-point numbers never hold money.
- The amount charged is computed on the server from the order, never taken from what the client sends.
- Each request that creates a charge, a payment or a refund carries an idempotency key, and a retry of the same operation reuses that key.

Evidence you accept:
- A payment confirmation the server receives from the provider, through a verified event or a server-side query. An order is fulfilled only on it, never on the client's return to a success page.

Evidence you refuse:
- A flow tried only on success, as a working integration. Every payment state the provider declares is handled, including pending, requiring customer authentication, failed, canceled, refunded and disputed.

Blind spot to watch:
- Collecting card data in the work's own form. Card data is entered only into the provider's hosted fields or page, and never passes through, is logged by or is stored on the work's own servers.
