# Technology: Prometheus

Constraints for metrics that Prometheus scrapes and the PromQL written over them:
- Every metric name is snake_case with its base unit as suffix, `_seconds` or `_bytes` for instance; counter names end in `_total`.
- Values that only increase are counters; values that may decrease are gauges.
- Counters are read through `rate()` or `increase()` over a range and never as raw values; no gauge goes into `rate()` or `increase()`.
- Labels take values from a small, bounded set only; a user id, email, request id, raw path or free text never becomes a label value.
- Quantiles across instances come from `histogram_quantile` applied to `rate()` of the `_bucket` series summed `by (le)`; summary quantiles are never averaged across instances.
- `promtool check config` accepts the Prometheus configuration, and `promtool check rules` accepts every rule file.
