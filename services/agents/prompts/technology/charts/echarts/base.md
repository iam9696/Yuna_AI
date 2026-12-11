# Technology: Apache ECharts

Constraints for charts drawn with Apache ECharts:
- With imports from `echarts/core`, every chart, component and renderer a chart uses is registered with `echarts.use`.
- The container passed to `echarts.init` has a width and a height when `init` runs.
- When the container changes size, the instance's `resize()` is called.
- A container holds one instance, and the instance is released with `dispose()` when its container leaves the page.
- `setOption` merges into the current option; removing series or components passes `notMerge` or `replaceMerge`.
