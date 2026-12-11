# Technology: Progressive Web App review

A web app built as a Progressive Web App is defective when:
- its pages link no web app manifest, or the manifest lacks `name` and `short_name`, icons of 192 or 512 pixels, `start_url`, or a `display` of `standalone`, `fullscreen` or `minimal-ui`;
- the service worker script is served from a path whose scope leaves out a page it must control;
- a cache the service worker fills has no versioned name, or its `activate` handler leaves the caches of other versions in place;
- a navigation request that fails for lack of network gets no offline page cached by the service worker at install.
