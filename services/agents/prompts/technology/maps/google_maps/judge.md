# Technology: Google Maps Platform review

Code that uses Google Maps Platform is defective when:
- the Maps JavaScript API is loaded synchronously, or a library is obtained without `importLibrary()`;
- it creates `google.maps.Marker` instances, or places advanced markers on a map without a `mapId`;
- the browser key has no HTTP referrer restriction to the site's origins or no API restriction;
- a web service such as Geocoding, Places or Routes is called from the browser, or with the browser key;
- it stores API content other than place IDs beyond the temporary caching the Service Specific Terms allow;
- a map is created in an element with no explicit height.
