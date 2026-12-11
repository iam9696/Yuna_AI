# Technology: Leaflet review

Code that shows maps with Leaflet is defective when:
- a map is shown without `leaflet.css` of the installed package loaded;
- the map container has no defined height when the map is created;
- a pair passed to `L.latLng`, `setView`, a marker or a polyline puts longitude first, or GeoJSON positions are swapped by hand instead of entering through `L.geoJSON`;
- a tile layer lacks the `attribution` its tile provider requires, or the attribution control is removed;
- a module evaluated on the server imports Leaflet;
- a map is created again on a container that already holds one, or is not removed with `map.remove()` when its container leaves the page.
