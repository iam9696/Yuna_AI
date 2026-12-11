# Technology: Chart.js review

A chart drawn with Chart.js 4 is defective when:
- it imports from `chart.js` and uses a controller, element, scale or plugin that is not registered with `Chart.register`;
- a new chart is created on a canvas whose previous chart was not destroyed, or the chart survives the unmount of its component;
- its `options.scales` uses `xAxes` or `yAxes` arrays instead of an object keyed by axis id;
- it sets `title`, `legend` or `tooltips` at the top level of `options` instead of under `options.plugins`;
- a responsive chart's canvas has its own size, or does not sit alone in a container sized by CSS;
- the chart is recreated on each data change instead of updating `chart.data` and calling `chart.update()`.
