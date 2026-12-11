# Technology: PayPal

Constraints for code that takes payments through PayPal:
- The client secret is used only on the server, to obtain OAuth access tokens; the JavaScript SDK in the browser is loaded with the `client-id` alone.
- `createOrder` of the JavaScript SDK buttons calls the work's server, which creates the order with `POST /v2/checkout/orders`; `actions.order.create` is not used.
- `onApprove` calls the work's server, which captures the order with `POST /v2/checkout/orders/{id}/capture`; `actions.order.capture` is not used.
- A webhook event is verified before it is processed with `POST /v1/notifications/verify-webhook-signature`, sending the values of its `PAYPAL-TRANSMISSION-ID`, `PAYPAL-TRANSMISSION-TIME`, `PAYPAL-TRANSMISSION-SIG`, `PAYPAL-CERT-URL` and `PAYPAL-AUTH-ALGO` headers, the `webhook_id` and the event; only `verification_status` `SUCCESS` lets it through.
- A payment is received when its capture has status `COMPLETED`; a `PENDING` capture waits for the `PAYMENT.CAPTURE.COMPLETED` webhook, and `PAYMENT.CAPTURE.DENIED` ends it.
- Each amount carries `currency_code` and `value`, a string with the decimals of its currency: two for EUR and USD, none for JPY.
- Sandbox requests go to `api-m.sandbox.paypal.com` with sandbox credentials and live requests to `api-m.paypal.com` with live credentials; the base URL and the credentials come from the same configuration.
