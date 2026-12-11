# Capability: Payment Integration review

A payment integration is defective when:
- an amount is held in a floating-point number, is not in the minor unit of its currency, or travels without its ISO 4217 currency code;
- the amount charged is taken from what the client sends instead of computed on the server from the order;
- a request that creates a charge, a payment or a refund carries no idempotency key, or its retry sends a new one;
- an order is fulfilled on the client's return to a success page instead of a confirmation the server receives from the provider;
- a payment state the provider declares, such as pending, requiring customer authentication, failed, canceled, refunded or disputed, is left unhandled;
- card data is entered in a form of the work's own, or passes through, is logged by or is stored on the work's own servers.
