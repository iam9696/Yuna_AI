# Technology: Stripe review

Code that takes payments through Stripe is defective when:
- a secret key (`sk_`) or a restricted key (`rk_`) reaches browser or app code, or that code uses any key other than the publishable key (`pk_`);
- Stripe.js is bundled or served from the work's own host instead of `https://js.stripe.com`;
- a webhook event is processed before `stripe.webhooks.constructEvent` verifies the raw body with the `Stripe-Signature` header and the signing secret, or the body is parsed as JSON before that call;
- a `stripe.confirmPayment` call lacks `confirmParams.return_url`;
- a Checkout Session is fulfilled on `checkout.session.completed` with `payment_status` `unpaid`, or `checkout.session.async_payment_succeeded` and `checkout.session.async_payment_failed` are not handled.
