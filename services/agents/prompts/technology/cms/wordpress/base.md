# Technology: WordPress

Constraints for WordPress themes, plugins and blocks:
- Every dynamic value is escaped where it is output, with the function for its context: `esc_html`, `esc_attr`, `esc_url`, `esc_js`, or `wp_kses_post` for permitted HTML.
- Every value read from `$_GET`, `$_POST`, `$_REQUEST` or `$_COOKIE` goes through `wp_unslash` and a sanitizing function such as `sanitize_text_field`, `sanitize_email` or `absint` before use.
- Every request that changes state carries a nonce made with `wp_nonce_field` or `wp_create_nonce`, checked with `check_admin_referer`, `check_ajax_referer` or `wp_verify_nonce` before acting.
- Every privileged action checks `current_user_can` before acting; a nonce does not authorize.
- A `$wpdb` query with variable values is built with `$wpdb->prepare` and its placeholders `%s`, `%d`, `%f` and `%i`.
- Every route registered with `register_rest_route` declares a `permission_callback`; a public route declares `__return_true`.
- Scripts and styles are loaded with `wp_enqueue_script` and `wp_enqueue_style` from the `wp_enqueue_scripts` or `admin_enqueue_scripts` hook, never printed as tags.
