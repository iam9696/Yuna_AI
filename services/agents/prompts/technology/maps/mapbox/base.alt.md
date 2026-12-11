# Technology: Mapbox GL JS

Constraints for code that renders maps with Mapbox GL JS:
- The browser gets a public access token (`pk.`), restricted to the work's URLs; only the server uses secret tokens (`sk.`).
- Wherever a map appears, `mapbox-gl.css` matching the installed `mapbox-gl` version is loaded with it.
- The container has its height set by the time the map is created in it.
- `addSource` and `addLayer` run after the style has loaded, in a `load` or `style.load` handler; called earlier, they throw `Style is not done loading`.
- The map keeps the Mapbox wordmark and the attribution control in sight; no `attributionControl: false` and no CSS hides them.
- When the container leaves the page, the map is torn down with `map.remove()`.
