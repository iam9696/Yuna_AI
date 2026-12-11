# Technology: Adyen

Constraints for code that charges customers with Adyen:
- Only the server holds the API key that goes in the `X-API-Key` header; in the browser, Drop-in and Components run with the client key, restricted to its allowed origins.
- No `NotificationRequestItem` is processed until the HMAC validator of the Adyen library has checked its `additionalData.hmacSignature` with the webhook's HMAC key.
- Authorisation of a payment is the `AUTHORISATION` webhook with `success` `"true"`, as a string; `Pending` or `Received` as the `resultCode` of the payment response is not final.
- Captures, refunds and cancellations are requested on the original payment's `pspReference`; the `received` status of their response is not the outcome, which comes in the `CAPTURE`, `REFUND` or `CANCELLATION` webhook.
- Live calls use the live endpoints with the account's own live URL prefix; test credentials only work on the test endpoints, live credentials only on the live ones.
