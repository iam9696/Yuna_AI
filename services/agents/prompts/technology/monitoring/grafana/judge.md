# Technology: Grafana review

Grafana dashboards, data sources and alerts are defective when:
- a data source or a dashboard exists only through the interface, with no provisioning file or dashboard JSON loaded by a provider;
- a dashboard JSON has no fixed `uid`, shares one with another dashboard, or carries a non-null `id`;
- a panel or query references its data source by display name instead of by `type` and `uid` or a data source variable;
- a `rate()` or `increase()` in a Prometheus panel query uses a range other than `$__rate_interval`;
- a password, token or key of a provisioned data source sits in `jsonData` or as a literal instead of in `secureJsonData` from an environment variable;
- an alert is a legacy panel alert instead of a Grafana-managed alert rule.
