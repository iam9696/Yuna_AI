# Technology: OpenTelemetry

Constraints for code instrumented with OpenTelemetry:
- The SDK is started in its own file, loaded before the application code with Node's `--require` or `--import`; instrumentations patch only modules loaded after it.
- Every service sets `service.name`, through `OTEL_SERVICE_NAME` or the resource attributes.
- Every span started by hand is ended with `span.end()` on every path, errors included.
- A failure inside a span is recorded with `span.recordException` and marked with `span.setStatus({ code: SpanStatusCode.ERROR })`.
- Span, metric and resource attributes use the semantic convention name where one exists, such as `http.request.method` or `http.response.status_code`; an attribute with no convention carries a namespace of its own.
- Library code depends only on `@opentelemetry/api`; only the application starts and configures the SDK.
