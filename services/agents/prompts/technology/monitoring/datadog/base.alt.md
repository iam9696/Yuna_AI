# Technology: Datadog

Constraints for code that reports to Datadog:
- `dd-trace` loads ahead of every other module: its `init` opens the entry file, or Node preloads it through `--require` or `--import`.
- Every service runs with `DD_ENV`, `DD_SERVICE` and `DD_VERSION`, or with the `env`, `service` and `version` tags, identical across its traces, metrics and logs.
- Only the server and the Agent hold API keys and application keys; browser and mobile code submits data through a client token.
- Logs are JSON and log injection is enabled, through `DD_LOGS_INJECTION=true` or `logInjection: true`; each log line carries the trace and span ids.
- Tags on custom metrics take values from a bounded set only; a user id, request id, email, timestamp or free text never becomes a metric tag.
