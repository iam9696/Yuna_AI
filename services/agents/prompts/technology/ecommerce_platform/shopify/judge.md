# Technology: Shopify review

An app or storefront built on Shopify's APIs is defective when:
- new admin work calls the REST Admin API instead of the GraphQL Admin API;
- a request names no API version, an unsupported one, or `unstable`;
- a webhook is processed without its `X-Shopify-Hmac-Sha256` header checked against the HMAC of the raw body under a timing-safe comparison;
- a public app lacks a subscription or a handler for `customers/data_request`, `customers/redact` or `shop/redact`;
- a GraphQL Admin call retries a `THROTTLED` error without waiting for the bucket to refill;
- an Admin API access token appears in browser code.
