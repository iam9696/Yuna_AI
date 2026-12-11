# Technology: Leaflet

Constraints for code that shows maps with Leaflet:
- `leaflet.css` from the installed `leaflet` package is loaded wherever a map is shown.
- The map container has a defined height when the map is created.
- `L.latLng`, `setView`, markers and polylines take latitude first, `[lat, lng]`; GeoJSON data keeps longitude first and enters through `L.geoJSON`, which converts it.
- Every tile layer declares, in its `attribution` option, the attribution its tile provider requires, and the attribution control stays on the map.
- Leaflet is imported only in code that runs in the browser; no module evaluated on the server imports it.
- A map is created once per container and removed with `map.remove()` when its container leaves the page; a second `L.map` on the same container throws `Map container is already initialized`.
