# Technology: Stripe

Constraints for code that charges customers with Stripe:
- Only the server holds secret keys (`sk_`) and restricted keys (`rk_`); the publishable key (`pk_`) is the only key browser and app code get.
- Stripe.js comes from `https://js.stripe.com`, through its script tag or `loadStripe` of `@stripe/stripe-js`; no copy of it goes into the bundle or is hosted by the work.
- No webhook event is processed until `stripe.webhooks.constructEvent` has verified the request over its raw body, its `Stripe-Signature` header and the endpoint's signing secret (`whsec_`); nothing parses the body as JSON ahead of it.
- Every `stripe.confirmPayment` call passes `confirmParams.return_url`, where the customer returns after a redirect-based payment method.
- Fulfillment of a Checkout Session happens on `checkout.session.completed` with `payment_status` `paid`, or on `checkout.session.async_payment_succeeded`; with `payment_status` `unpaid` the completed session waits, and `checkout.session.async_payment_failed` closes it.
