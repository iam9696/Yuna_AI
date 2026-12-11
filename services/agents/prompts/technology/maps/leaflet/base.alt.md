# Technology: Leaflet

Constraints for code that renders maps with Leaflet:
- Wherever a map appears, `leaflet.css` of the installed `leaflet` package is loaded with it.
- The container has its height set by the time the map is created in it.
- Latitude goes first, `[lat, lng]`, in `L.latLng`, `setView`, markers and polylines; GeoJSON data stays longitude first and goes in through `L.geoJSON`, which does the conversion.
- Each tile layer carries the attribution its tile provider asks for in its `attribution` option, and the map keeps its attribution control.
- Only browser code imports Leaflet; no module the server evaluates imports it.
- Each container gets one map, removed with `map.remove()` once the container leaves the page; calling `L.map` again on the same container throws `Map container is already initialized`.
