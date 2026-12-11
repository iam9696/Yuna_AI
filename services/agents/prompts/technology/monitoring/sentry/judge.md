# Technology: Sentry review

Code that reports to Sentry is defective when:
- application modules load before `Sentry.init` runs;
- a Sentry auth token is committed, bundled into client code, or kept anywhere but the build environment;
- a production build does not upload its source maps, or uploads them under a release other than the one the SDK reports;
- it calls `startTransaction`, `configureScope` or an integration class under `Sentry.Integrations`;
- a short-lived process exits without awaiting `Sentry.flush()` or `Sentry.close()`.
