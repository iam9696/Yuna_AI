# Technology: Datadog review

Code instrumented with Datadog is defective when:
- a module is loaded before `dd-trace` is initialized, without a `--require` or `--import` preload;
- a service lacks `DD_ENV`, `DD_SERVICE` or `DD_VERSION`, or sets them differently for its traces, metrics and logs;
- an API key or an application key reaches a browser or a mobile app, or browser or mobile code sends data without a client token;
- log injection is off, or logs are not JSON, so log lines carry no trace and span ids;
- a custom metric carries a tag whose values are unbounded, such as a user id, request id, email, timestamp or free text.
