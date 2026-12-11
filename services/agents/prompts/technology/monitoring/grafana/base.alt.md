# Technology: Grafana

Constraints for what Grafana loads as dashboards, data sources and alerts:
- Files provision both data sources and dashboards: YAML provisioning files declare `apiVersion: 1`, and a dashboard provider loads the dashboard JSON files.
- Every dashboard JSON has its own fixed `uid` and an `id` of `null`.
- A panel or query points at its data source with an object holding `type` and `uid`, or with a data source template variable; the display name is never the reference.
- In Prometheus panel queries, the range of `rate()` and `increase()` is `$__rate_interval`.
- A provisioned data source keeps its passwords, tokens and keys in `secureJsonData`, read from environment variables as `$NAME` or `${NAME}`; neither `jsonData` nor a literal holds any of them.
- Every alert is a Grafana-managed alert rule of Grafana Alerting; there are no legacy panel alerts, which Grafana 11 removed.
