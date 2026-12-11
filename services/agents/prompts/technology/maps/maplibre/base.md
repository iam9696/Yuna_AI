# Technology: MapLibre GL JS

Constraints for code that shows maps with MapLibre GL JS:
- Maps are built with the `maplibre-gl` package and its `maplibregl` namespace (`maplibregl.Map`, `maplibregl.Marker`); no `mapbox-gl` import or `mapboxgl` reference is mixed in.
- Each map is created with its `style` option set to a MapLibre Style Spec document, given by URL or as an object.
- `maplibre-gl.css` of the installed `maplibre-gl` version is loaded wherever a map is shown.
- The map container has a defined height when the map is created.
- Sources and layers are added once the style has loaded, inside a `load` or `style.load` handler; `addSource` or `addLayer` before that throws `Style is not done loading`.
- Each source of the style declares the `attribution` its data provider requires, and the attribution control stays on the map; `attributionControl: false` is not used.
- `map.remove()` is called when the map's container leaves the page.
