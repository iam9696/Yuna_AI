# Technology: Prometheus

Constraints for metrics exposed to Prometheus and the PromQL that reads them:
- Metric names are snake_case and end in their base unit, such as `_seconds` or `_bytes`; a counter's name ends in `_total`.
- A value that only goes up is exposed as a counter; a value that can go down is exposed as a gauge.
- A counter is queried with `rate()` or `increase()` over a range, never by its raw value; `rate()` and `increase()` are never applied to a gauge.
- Label values come from a small bounded set; user ids, emails, request ids, raw paths and free text are never label values.
- A quantile across instances is computed with `histogram_quantile` over `rate()` of the `_bucket` series summed `by (le)`; quantiles of summaries are never averaged across instances.
- The Prometheus configuration passes `promtool check config`, and every rule file passes `promtool check rules`.
