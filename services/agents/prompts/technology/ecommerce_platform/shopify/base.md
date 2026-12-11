# Technology: Shopify

Constraints for apps and storefronts built on Shopify's APIs:
- Admin operations go through the GraphQL Admin API; the REST Admin API is legacy and is not used for new work.
- Every Admin and Storefront API request names a supported stable version in `YYYY-MM` form, in its URL or in the `apiVersion` of the Shopify library that builds it.
- A webhook request is processed only after the base64 HMAC-SHA256 of its raw body, keyed with the app's client secret, equals its `X-Shopify-Hmac-Sha256` header under a timing-safe comparison.
- A public app subscribes to the `customers/data_request`, `customers/redact` and `shop/redact` compliance webhooks and fulfils each request it receives.
- GraphQL Admin calls read the cost in `extensions.cost` and, after a `THROTTLED` error, wait for the bucket to refill before retrying.
- Browser code uses only a public Storefront API access token; an Admin API access token is used only from server code.
