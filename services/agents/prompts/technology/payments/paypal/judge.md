# Technology: PayPal review

Code that takes payments through PayPal is defective when:
- the client secret reaches browser code, or the JavaScript SDK is loaded with anything beyond the `client-id`;
- the order is created in the browser with `actions.order.create` instead of by the work's server with `POST /v2/checkout/orders`;
- the order is captured in the browser with `actions.order.capture` instead of by the work's server with `POST /v2/checkout/orders/{id}/capture`;
- a webhook event is processed without `POST /v1/notifications/verify-webhook-signature`, or with a `verification_status` other than `SUCCESS`;
- a payment counts as received with a capture status other than `COMPLETED`, or `PAYMENT.CAPTURE.COMPLETED` and `PAYMENT.CAPTURE.DENIED` are not handled for a `PENDING` capture;
- an amount lacks `currency_code`, or its `value` is a number or a string with decimals its currency does not have;
- sandbox and live base URLs or credentials are mixed, or the base URL is written into the code apart from the credentials' configuration.
