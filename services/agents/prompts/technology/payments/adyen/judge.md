# Technology: Adyen review

Code that takes payments through Adyen is defective when:
- the API key or the `X-API-Key` header reaches browser code, or Drop-in or Components run with anything other than the client key;
- a `NotificationRequestItem` is processed without its `additionalData.hmacSignature` being validated with the webhook's HMAC key;
- a payment is taken as authorised from a `resultCode` of `Pending` or `Received`, or `success` of the `AUTHORISATION` webhook is compared as a boolean instead of the string `"true"`;
- a capture, refund or cancellation is taken as done from its `received` response instead of its `CAPTURE`, `REFUND` or `CANCELLATION` webhook, or is not requested on the original `pspReference`;
- live requests go to an endpoint without the account's live URL prefix, or test and live credentials are mixed with the other environment's endpoints.
