# Technology: Mollie review

Code that takes payments through Mollie is defective when:
- a `live_` or `test_` API key reaches browser code, or Mollie Components receive anything beyond the profile ID;
- a payment is created without its `webhookUrl` or its `redirectUrl`;
- the customer is sent anywhere other than the `_links.checkout.href` of the created payment to pay;
- the webhook handler takes a status from the request instead of fetching the payment by its `id` from the API;
- `amount.value` is a number, or a string without exactly the decimals of its currency, or `amount.currency` is missing;
- a payment counts as confirmed with a status other than `paid`, or `canceled`, `expired` and `failed` are not handled as ending it.
