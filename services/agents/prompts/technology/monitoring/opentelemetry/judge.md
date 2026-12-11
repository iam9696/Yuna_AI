# Technology: OpenTelemetry review

Code instrumented with OpenTelemetry is defective when:
- the SDK starts inside the application code, or after the modules it should instrument are loaded, instead of in a file preloaded with `--require` or `--import`;
- a service exports telemetry without `service.name`, so it reports as `unknown_service`;
- a span started by hand is left without `span.end()` on some path, an error path included;
- a failure inside a span is not recorded with `span.recordException` or not marked with `SpanStatusCode.ERROR`;
- an attribute uses its own name where a semantic convention name exists, or a custom attribute has no namespace;
- library code imports an SDK package or configures the SDK instead of depending only on `@opentelemetry/api`.
