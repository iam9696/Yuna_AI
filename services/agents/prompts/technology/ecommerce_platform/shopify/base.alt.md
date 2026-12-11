# Technology: Shopify

Constraints for apps and storefronts written against Shopify's APIs:
- The GraphQL Admin API carries every admin operation; new work does not use the legacy REST Admin API.
- Each Admin or Storefront API request states a supported stable `YYYY-MM` version, in the URL or through the `apiVersion` of the Shopify library building it.
- No webhook request is handled until a timing-safe comparison shows its `X-Shopify-Hmac-Sha256` header equal to the base64 HMAC-SHA256 of the raw body under the app's client secret.
- Public apps subscribe to the `customers/data_request`, `customers/redact` and `shop/redact` compliance webhooks and carry out every request that arrives.
- Each GraphQL Admin call checks `extensions.cost`, and a `THROTTLED` error is retried only once the bucket has refilled.
- The browser holds nothing but a public Storefront API access token; Admin API access tokens stay in server code.
