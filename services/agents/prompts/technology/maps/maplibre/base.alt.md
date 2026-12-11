# Technology: MapLibre GL JS

Constraints for code that renders maps with MapLibre GL JS:
- The `maplibre-gl` package and its `maplibregl` namespace build every map (`maplibregl.Map`, `maplibregl.Marker`); nothing imports `mapbox-gl` or refers to `mapboxgl` alongside it.
- The `style` option of every new map is a MapLibre Style Spec document, passed as a URL or as an object.
- Wherever a map appears, `maplibre-gl.css` matching the installed `maplibre-gl` version is loaded with it.
- The container has its height set by the time the map is created in it.
- `addSource` and `addLayer` run after the style has loaded, in a `load` or `style.load` handler; called earlier, they throw `Style is not done loading`.
- Every source in the style carries the `attribution` its data provider asks for, and the map keeps its attribution control; no map sets `attributionControl: false`.
- When the container leaves the page, the map is torn down with `map.remove()`.
