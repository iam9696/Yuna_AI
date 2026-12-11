# Technology: Mapbox GL JS review

Code that shows maps with Mapbox GL JS is defective when:
- a secret token (`sk.`) reaches browser code, or the public token is not restricted to the work's URLs;
- a map is shown without `mapbox-gl.css` of the installed `mapbox-gl` version;
- the map container has no defined height when the map is created;
- `addSource` or `addLayer` runs before the style has loaded, outside a `load` or `style.load` handler;
- the Mapbox wordmark or the attribution control is removed with `attributionControl: false` or hidden with CSS;
- a map is left without `map.remove()` when its container leaves the page.
