# Technology: Prometheus review

Prometheus metrics and their PromQL are defective when:
- a metric name is not snake_case, lacks its base unit, or is a counter whose name does not end in `_total`;
- a value that only goes up is exposed as a gauge, or a value that can go down as a counter;
- an expression reads a counter by its raw value, or applies `rate()` or `increase()` to a gauge;
- a label takes unbounded values, such as user ids, emails, request ids, raw paths or free text;
- a quantile across instances skips `histogram_quantile` over `rate()` of `_bucket` summed `by (le)`, or averages summary quantiles;
- `promtool check config` or `promtool check rules` rejects a file.
