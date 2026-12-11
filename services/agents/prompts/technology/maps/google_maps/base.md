# Technology: Google Maps Platform

Constraints for code that uses Google Maps Platform:
- The Maps JavaScript API is loaded asynchronously, through the dynamic library import bootstrap or `@googlemaps/js-api-loader`, and each library is obtained with `await google.maps.importLibrary()`.
- Markers are `AdvancedMarkerElement` instances from the `marker` library, on a map created with a `mapId`; `google.maps.Marker` is deprecated.
- The key used in the browser is restricted by HTTP referrer to the site's own origins and by API to the APIs the page calls.
- Web service APIs such as Geocoding, Places and Routes are called from server code with a separate key restricted by IP address and by API, never with the browser key.
- Only place IDs are stored without limit; other content the APIs return is not stored beyond the temporary caching the Service Specific Terms allow.
- The element a map is created in has an explicit height.
