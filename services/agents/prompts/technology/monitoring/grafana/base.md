# Technology: Grafana

Constraints for Grafana dashboards, data sources and alerts:
- Data sources and dashboards are provisioned from files: YAML provisioning files with `apiVersion: 1`, and dashboard JSON files that a dashboard provider loads.
- Each dashboard JSON carries a fixed `uid` of its own, and its `id` is `null`.
- Panels and queries reference their data source as an object with `type` and `uid`, or through a data source template variable, never by its display name.
- `rate()` and `increase()` in Prometheus panel queries take `$__rate_interval` as their range.
- Passwords, tokens and keys of a provisioned data source go in `secureJsonData` and are taken from environment variables with `$NAME` or `${NAME}`; none is written in `jsonData` or as a literal.
- Alerts are Grafana-managed alert rules of Grafana Alerting; the legacy panel alerts, removed in Grafana 11, are not used.
