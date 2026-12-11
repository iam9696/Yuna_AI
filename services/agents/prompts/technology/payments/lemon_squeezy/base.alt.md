# Technology: Lemon Squeezy

Constraints for code that charges customers with Lemon Squeezy:
- Only the server sends the API key, as a Bearer token; it never reaches browser code.
- Each API request carries `Accept: application/vnd.api+json` and `Content-Type: application/vnd.api+json`, and its body is JSON:API, built from `data.type` and `data.attributes`, with linked objects under `data.relationships`.
- No webhook event is processed until the request is verified: its `X-Signature` header has to equal the hex HMAC-SHA256 of the raw body, keyed with the webhook's signing secret.
- Identifiers of the work's own records go into `checkout_data.custom` when the checkout is created, and come back in `meta.custom_data` of the webhook event.
- What a subscription grants is decided by the `status` of its latest subscription event: `on_trial` and `active` give access, `cancelled` gives it until `ends_at`, `expired` gives none.
