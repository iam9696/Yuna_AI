# Technology: Lemon Squeezy review

Code that sells through Lemon Squeezy is defective when:
- the API key reaches browser code, or is sent other than as a Bearer token from the server;
- an API request lacks `Accept: application/vnd.api+json` or `Content-Type: application/vnd.api+json`, or its body is not JSON:API with `data.type` and `data.attributes` and its linked objects in `data.relationships`;
- a webhook event is processed before the hex HMAC-SHA256 of the raw body, keyed with the signing secret, is checked against `X-Signature`;
- a checkout is linked to the work's own records by anything other than `checkout_data.custom`, read back from `meta.custom_data`;
- access is granted on an `expired` subscription, kept for a `cancelled` one past `ends_at`, or denied to an `on_trial` or `active` one.
