# Technology: Stripe

Constraints for code that takes payments through Stripe:
- Secret keys (`sk_`) and restricted keys (`rk_`) are used only on the server; browser and app code receive only the publishable key (`pk_`).
- Stripe.js is loaded from `https://js.stripe.com`, by its script tag or through `loadStripe` of `@stripe/stripe-js`; it is never bundled or served from the work's own host.
- A webhook request is verified with `stripe.webhooks.constructEvent` over its raw body, its `Stripe-Signature` header and the endpoint's signing secret (`whsec_`) before its event is processed; the body is not parsed as JSON before that call.
- `stripe.confirmPayment` always receives `confirmParams.return_url`, the page the customer comes back to after a redirect-based payment method.
- A Checkout Session is fulfilled on `checkout.session.completed` with `payment_status` `paid`, or on `checkout.session.async_payment_succeeded`; a completed session with `payment_status` `unpaid` waits, and `checkout.session.async_payment_failed` ends it.
