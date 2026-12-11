# Technology: Sentry

Constraints for code that reports to Sentry with its JavaScript SDK:
- `Sentry.init` runs before any other application module: in Node, in an instrument file loaded first, through `--import` for ES modules; in the browser, before the application mounts.
- The DSN may reach clients; the auth token that uploads source maps and creates releases lives only in the build environment, as `SENTRY_AUTH_TOKEN`, and is never committed or bundled.
- Production builds upload their source maps to Sentry, with the Sentry bundler plugin or `sentry-cli`, under the same release the SDK reports.
- No API removed in version 8 of the SDK is called: `startTransaction`, `configureScope` and the integration classes under `Sentry.Integrations`. Spans start with `startSpan`, and integrations are functions such as `browserTracingIntegration()`.
- A short-lived process, such as a script or a serverless function, awaits `Sentry.flush()` or `Sentry.close()` before it exits.
