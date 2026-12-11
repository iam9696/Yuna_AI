# Technology: PostHog

Constraints for code that captures analytics or evaluates feature flags with PostHog:
- The only key that browser and app code passes to PostHog is the project API key; a personal API key stays on the server.
- `posthog.init` is given `opt_out_capturing_by_default: true`, and `posthog.opt_in_capturing()` is called at the visitor's acceptance and not before.
- After sign-in, `posthog.identify` receives the stable identifier the backend gave the user.
- Signing out calls `posthog.reset()`.
- A branch on a feature flag reads the flag once flags have loaded, via `posthog.onFeatureFlags` or the React hooks, and copes with the `undefined` a not-yet-loaded flag returns.
- In a short-lived process, `posthog-node` awaits `posthog.shutdown()` before the process or the function invocation finishes.
