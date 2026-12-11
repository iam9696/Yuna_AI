# Technology: WordPress

Constraints for code in WordPress themes, plugins and blocks:
- Dynamic values are escaped at output with the function that fits the context: `esc_html`, `esc_attr`, `esc_url`, `esc_js`, or `wp_kses_post` where some HTML is allowed.
- Input from `$_GET`, `$_POST`, `$_REQUEST` or `$_COOKIE` is unslashed with `wp_unslash` and cleaned by a sanitizer such as `sanitize_text_field`, `sanitize_email` or `absint` before it is used.
- No state-changing request is acted on until its nonce, made with `wp_nonce_field` or `wp_create_nonce`, passes `check_admin_referer`, `check_ajax_referer` or `wp_verify_nonce`.
- `current_user_can` is checked before any privileged action; the nonce alone grants nothing.
- `$wpdb` queries that hold variables are built through `$wpdb->prepare` with the `%s`, `%d`, `%f` and `%i` placeholders.
- `register_rest_route` always receives a `permission_callback`; for a public route it is `__return_true`.
- `wp_enqueue_script` and `wp_enqueue_style`, called from the `wp_enqueue_scripts` or `admin_enqueue_scripts` hook, load every script and style; no tag is printed directly.
