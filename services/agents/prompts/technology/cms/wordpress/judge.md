# Technology: WordPress review

WordPress theme, plugin or block code is defective when:
- a dynamic value is output without the escaping function for its context;
- request input from `$_GET`, `$_POST`, `$_REQUEST` or `$_COOKIE` is used without `wp_unslash` and a sanitizing function;
- a state-changing request is acted on without a nonce checked by `check_admin_referer`, `check_ajax_referer` or `wp_verify_nonce`;
- a privileged action runs without a `current_user_can` check, or relies on the nonce to authorize;
- a `$wpdb` query interpolates a variable instead of going through `$wpdb->prepare`;
- a route registered with `register_rest_route` has no `permission_callback`;
- a script or stylesheet is printed as a tag instead of enqueued from its hook.
