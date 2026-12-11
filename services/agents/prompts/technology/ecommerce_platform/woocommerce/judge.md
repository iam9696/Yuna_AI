# Technology: WooCommerce review

WooCommerce extension, theme or integration code is defective when:
- it reads or writes order or product data with `get_post_meta`, `update_post_meta`, `WP_Query` or direct post queries instead of the CRUD objects;
- an extension does not declare its compatibility with `custom_order_tables`;
- a webhook is processed without its `X-WC-Webhook-Signature` header checked against the HMAC of the raw body under a timing-safe comparison;
- a template is changed outside a theme override, or an override carries a `@version` behind the template it overrides;
- it changes behaviour by editing WooCommerce's own files instead of through actions and filters;
- it customizes the block-based Cart or Checkout with classic checkout hooks such as `woocommerce_checkout_fields`.
