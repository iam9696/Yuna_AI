# Technology: Mapbox GL JS

Constraints for code that shows maps with Mapbox GL JS:
- Browser code uses a public access token (`pk.`) restricted to the work's URLs; secret tokens (`sk.`) are used only on the server.
- `mapbox-gl.css` of the installed `mapbox-gl` version is loaded wherever a map is shown.
- The map container has a defined height when the map is created.
- Sources and layers are added once the style has loaded, inside a `load` or `style.load` handler; `addSource` or `addLayer` before that throws `Style is not done loading`.
- The Mapbox wordmark and the attribution control stay visible on the map; neither `attributionControl: false` nor CSS hides them.
- `map.remove()` is called when the map's container leaves the page.
