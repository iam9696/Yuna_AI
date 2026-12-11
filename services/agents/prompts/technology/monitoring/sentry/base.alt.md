# Technology: Sentry

Constraints for code instrumented with the Sentry JavaScript SDK:
- `Sentry.init` comes ahead of every other application module: in Node it sits in an instrument file that loads first, via `--import` for ES modules; in the browser it runs before the application mounts.
- Clients may receive the DSN; the auth token for source map uploads and releases stays in the build environment as `SENTRY_AUTH_TOKEN`, and no commit or bundle contains it.
- Every production build sends its source maps to Sentry through the Sentry bundler plugin or `sentry-cli`, under the release the SDK reports.
- The code calls nothing the SDK removed in version 8: no `startTransaction`, no `configureScope`, no integration class under `Sentry.Integrations`. `startSpan` opens spans, and integrations are functions such as `browserTracingIntegration()`.
- Before a short-lived process exits, a script or a serverless function for instance, it awaits `Sentry.flush()` or `Sentry.close()`.
