# Technology: Progressive Web App

Constraints for web apps delivered as a Progressive Web App:
- Each page links, through `<link rel="manifest">`, a web app manifest with `name` or `short_name`, icons at 192 and 512 pixels, a `start_url`, and a `display` of `standalone`, `fullscreen` or `minimal-ui`.
- The path the service worker script is served from gives it a scope that covers all the pages it has to control; without an explicit scope, that scope is the script's own directory.
- The service worker names each cache it fills with a version, and its `activate` handler removes the caches of any other version.
- When a navigation request fails for want of a network, the response is an offline page that the service worker cached at install time.
