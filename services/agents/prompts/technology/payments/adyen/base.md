# Technology: Adyen

Constraints for code that takes payments through Adyen:
- The API key sent in the `X-API-Key` header is used only on the server; Drop-in and Components in the browser use the client key, limited to the allowed origins.
- Each `NotificationRequestItem` is verified against its `additionalData.hmacSignature` with the webhook's HMAC key, through the HMAC validator of the Adyen library, before it is processed.
- A payment is authorised when its `AUTHORISATION` webhook arrives with `success` `"true"`, a string; a `resultCode` of `Pending` or `Received` in the payment response is not a final result.
- A capture, refund or cancellation is requested on the `pspReference` of the original payment; its response with status `received` is not its outcome, which arrives in the `CAPTURE`, `REFUND` or `CANCELLATION` webhook.
- Live requests go to the live endpoints with the account's live URL prefix; test credentials work only against the test endpoints, and live credentials only against the live ones.
