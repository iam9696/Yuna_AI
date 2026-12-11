# Technology: OpenTelemetry

Constraints for code that emits telemetry through OpenTelemetry:
- A file of its own starts the SDK, and Node loads it ahead of the application code through `--require` or `--import`; only modules loaded afterwards get instrumented.
- `service.name` is set for every service, with `OTEL_SERVICE_NAME` or in the resource attributes.
- A span opened by hand reaches `span.end()` on each path out, error paths too.
- When something fails inside a span, `span.recordException` records it and `span.setStatus({ code: SpanStatusCode.ERROR })` marks it.
- Attributes of spans, metrics and resources take the semantic convention name whenever there is one, `http.request.method` or `http.response.status_code` for instance; an attribute without a convention gets its own namespace.
- Library code imports nothing but `@opentelemetry/api`; starting and configuring the SDK belongs to the application alone.
