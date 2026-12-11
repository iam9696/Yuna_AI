# Technology: Chart.js

Constraints for charts drawn with Chart.js 4:
- With imports from `chart.js`, every controller, element, scale and plugin a chart uses is registered with `Chart.register`; only `chart.js/auto` registers everything.
- A canvas holds one chart: the previous chart is destroyed with `destroy()` before another is created on the same canvas, and when its component unmounts.
- `options.scales` is an object keyed by axis id (`x`, `y` or a custom id); there are no `xAxes` or `yAxes` arrays.
- `title`, `legend` and `tooltip` options live under `options.plugins`, never at the top level of `options`.
- A responsive chart's canvas sits alone in a container whose size comes from CSS; the canvas itself gets no size.
- New data changes `chart.data` and calls `chart.update()`; the chart is not recreated.
