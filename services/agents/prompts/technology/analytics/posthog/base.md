# Technology: PostHog

Constraints for code that sends analytics or reads feature flags with PostHog:
- Browser and app code initializes PostHog with the project API key only; a personal API key is used only on the server.
- `posthog.init` sets `opt_out_capturing_by_default: true`, and `posthog.opt_in_capturing()` runs only when the visitor accepts.
- `posthog.identify` is called after sign-in with the stable identifier the backend assigns to the user.
- `posthog.reset()` runs when the user signs out.
- Code that branches on a feature flag reads it after the flags have loaded, through `posthog.onFeatureFlags` or the React hooks, and handles the `undefined` of a flag not loaded yet.
- `posthog-node` in a short-lived process awaits `posthog.shutdown()` before the process or the function invocation ends.
