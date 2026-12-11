# Technology: PayPal

Constraints for code that charges customers with PayPal:
- Only the server holds the client secret, and uses it to get OAuth access tokens; the browser loads the JavaScript SDK with nothing but the `client-id`.
- The `createOrder` callback of the JavaScript SDK buttons asks the work's server to create the order with `POST /v2/checkout/orders`; nothing calls `actions.order.create`.
- The `onApprove` callback asks the work's server to capture the order with `POST /v2/checkout/orders/{id}/capture`; nothing calls `actions.order.capture`.
- No webhook event is processed until `POST /v1/notifications/verify-webhook-signature` has checked it with the values of its `PAYPAL-TRANSMISSION-ID`, `PAYPAL-TRANSMISSION-TIME`, `PAYPAL-TRANSMISSION-SIG`, `PAYPAL-CERT-URL` and `PAYPAL-AUTH-ALGO` headers, the `webhook_id` and the event itself; any `verification_status` other than `SUCCESS` stops it.
- Money counts as received once the capture's status is `COMPLETED`; a capture in `PENDING` waits for `PAYMENT.CAPTURE.COMPLETED`, and `PAYMENT.CAPTURE.DENIED` closes it.
- Every amount has `currency_code` and `value`, the latter a string with its currency's decimals: two for EUR and USD, none for JPY.
- `api-m.sandbox.paypal.com` takes sandbox calls with sandbox credentials and `api-m.paypal.com` takes live calls with live credentials; one configuration supplies both the base URL and the credentials.
