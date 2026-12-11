# Technology: WooCommerce

Constraints for WooCommerce extensions, themes and integrations:
- Orders and products are read and written through the CRUD objects, `wc_get_order`, `wc_get_orders` and `wc_get_product` with their getters, setters and `save()`, never through `get_post_meta`, `update_post_meta`, `WP_Query` or direct queries on posts.
- An extension declares its compatibility with custom order tables with `FeaturesUtil::declare_compatibility('custom_order_tables', __FILE__, true)` on the `before_woocommerce_init` hook.
- A webhook request is processed only after the base64 HMAC-SHA256 of its raw body, keyed with the webhook's secret, equals its `X-WC-Webhook-Signature` header under a timing-safe comparison.
- A template is changed by copying it into the theme's `woocommerce` folder and editing the copy, with its `@version` header in step with the template it overrides.
- Behaviour is changed through WooCommerce actions and filters from the extension or the theme, never by editing WooCommerce's own files.
- The block-based Cart and Checkout are customized through the Store API extension points, the Additional Checkout Fields API or the blocks' slot and fill points; classic checkout hooks such as `woocommerce_checkout_fields` do not reach them.
