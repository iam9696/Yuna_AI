# Technology: Apache ECharts review

A chart drawn with Apache ECharts is defective when:
- it imports from `echarts/core` and uses a chart, component or renderer that is not registered with `echarts.use`;
- `echarts.init` runs on a container without a width or a height;
- its container can change size and nothing calls the instance's `resize()`;
- a second instance is created on the same container, or the instance is not released with `dispose()` when its container leaves the page;
- a `setOption` call meant to remove series or components passes neither `notMerge` nor `replaceMerge`.
