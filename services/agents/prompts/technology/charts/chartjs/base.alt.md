# Technology: Chart.js

Constraints for charts rendered with Chart.js 4:
- Importing from `chart.js` means registering, with `Chart.register`, each controller, element, scale and plugin the chart needs; `chart.js/auto` is the only import that registers all of them.
- One chart per canvas: before a new chart is created on a canvas, and when its component unmounts, the previous one is released with `destroy()`.
- `options.scales` is keyed by axis id (`x`, `y` or a custom id); `xAxes` and `yAxes` arrays are not written.
- The `title`, `legend` and `tooltip` options go inside `options.plugins`, not directly in `options`.
- The canvas of a responsive chart is the only child of a container sized by CSS; no size is set on the canvas.
- When the data changes, `chart.data` is updated and `chart.update()` is called, without building the chart again.
