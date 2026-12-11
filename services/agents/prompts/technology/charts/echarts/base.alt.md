# Technology: Apache ECharts

Constraints for charts rendered with Apache ECharts:
- Importing from `echarts/core` means registering with `echarts.use` each chart, component and renderer the chart needs.
- `echarts.init` only runs on a container that already has a width and a height.
- A change in the container's size is followed by a call to the instance's `resize()`.
- One instance per container, released with `dispose()` once its container leaves the page.
- `setOption` merges with the option already set; to drop series or components, pass `notMerge` or `replaceMerge`.
