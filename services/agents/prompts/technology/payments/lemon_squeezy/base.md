# Technology: Lemon Squeezy

Constraints for code that sells through Lemon Squeezy:
- The API key is sent as a Bearer token only from the server; browser code never receives it.
- Every API request sends `Accept: application/vnd.api+json` and `Content-Type: application/vnd.api+json`, and request bodies follow JSON:API, with `data.type` and `data.attributes`, and the linked objects in `data.relationships`.
- A webhook request is verified before its event is processed: the hex HMAC-SHA256 of its raw body, keyed with the webhook's signing secret, equals its `X-Signature` header.
- The work's own identifiers travel in `checkout_data.custom` when the checkout is created, and are read back from `meta.custom_data` of the webhook event.
- Access to a subscription follows the `status` of its latest subscription event: `on_trial` and `active` grant it, `cancelled` grants it until `ends_at`, and `expired` does not.
