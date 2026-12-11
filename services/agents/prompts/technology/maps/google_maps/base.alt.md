# Technology: Google Maps Platform

Constraints for code built on Google Maps Platform:
- The Maps JavaScript API loads asynchronously, via the dynamic library import bootstrap or `@googlemaps/js-api-loader`, and every library comes from `await google.maps.importLibrary()`.
- Each marker is an `AdvancedMarkerElement` from the `marker` library, placed on a map that has a `mapId`; the deprecated `google.maps.Marker` is not used.
- The browser key carries an HTTP referrer restriction to the site's own origins and an API restriction to the APIs the page uses.
- Geocoding, Places, Routes and the other web service APIs are called by server code with a key of their own, restricted by IP address and by API; the browser key is never used for them.
- Place IDs are the only content kept indefinitely; anything else the APIs return is kept no longer than the temporary caching the Service Specific Terms permit.
- A map's container element has its height set explicitly.
