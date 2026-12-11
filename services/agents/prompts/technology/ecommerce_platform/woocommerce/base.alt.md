# Technology: WooCommerce

Constraints for WooCommerce extensions, themes and integration code:
- Order and product data goes through the CRUD objects only: `wc_get_order`, `wc_get_orders` and `wc_get_product`, their getters and setters, and `save()`; `get_post_meta`, `update_post_meta`, `WP_Query` and direct post queries are not used for it.
- Each extension calls `FeaturesUtil::declare_compatibility('custom_order_tables', __FILE__, true)` on `before_woocommerce_init` to state its custom order tables compatibility.
- Webhook requests are handled only once a timing-safe comparison shows the `X-WC-Webhook-Signature` header equal to the base64 HMAC-SHA256 of the raw body under the webhook's secret.
- Templates are changed in a copy inside the theme's `woocommerce` folder whose `@version` header keeps pace with the template it overrides.
- WooCommerce actions and filters, hooked from the extension or the theme, carry every change of behaviour; WooCommerce's files stay untouched.
- Customizing the block-based Cart and Checkout uses the Store API extension points, the Additional Checkout Fields API or the blocks' slot and fill points; `woocommerce_checkout_fields` and the other classic checkout hooks have no effect there.
