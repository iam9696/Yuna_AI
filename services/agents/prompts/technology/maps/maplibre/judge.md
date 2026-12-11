# Technology: MapLibre GL JS review

Code that shows maps with MapLibre GL JS is defective when:
- it imports `mapbox-gl` or refers to `mapboxgl` instead of the `maplibre-gl` package and its `maplibregl` namespace;
- a map is created without its `style` option set to a MapLibre Style Spec document;
- a map is shown without `maplibre-gl.css` of the installed `maplibre-gl` version;
- the map container has no defined height when the map is created;
- `addSource` or `addLayer` runs before the style has loaded, outside a `load` or `style.load` handler;
- a source of the style lacks the `attribution` its data provider requires, or a map sets `attributionControl: false`;
- a map is left without `map.remove()` when its container leaves the page.
