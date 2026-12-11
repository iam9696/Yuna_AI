# Technology: Progressive Web App

Constraints for web apps built as a Progressive Web App:
- The pages link a web app manifest (`<link rel="manifest">`) that declares `name` or `short_name`, icons of 192 and 512 pixels, `start_url`, and `display` set to `standalone`, `fullscreen` or `minimal-ui`.
- The service worker script is served from a path whose scope covers every page it must control; its default scope is the directory the script is served from.
- Each cache the service worker fills has a versioned name, and its `activate` handler deletes the caches of other versions.
- A navigation request that fails for lack of network is answered with an offline page the service worker cached when it installed.
