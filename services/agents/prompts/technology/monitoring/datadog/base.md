# Technology: Datadog

Constraints for code instrumented with Datadog:
- `dd-trace` is initialized before any other module is loaded: its `init` is the first statement of the entry file, or it is preloaded with Node's `--require` or `--import`.
- Each service sets `DD_ENV`, `DD_SERVICE` and `DD_VERSION`, or the `env`, `service` and `version` tags, the same for its traces, metrics and logs.
- API keys and application keys stay on the server and in the Agent; code that runs in a browser or a mobile app sends data with a client token.
- Log injection is on, with `DD_LOGS_INJECTION=true` or `logInjection: true`, and logs are written as JSON; the trace and span ids reach every log line.
- Custom metrics carry only tags with a bounded set of values; user ids, request ids, emails, timestamps and free text are never metric tags.
