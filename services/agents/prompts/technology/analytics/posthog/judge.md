# Technology: PostHog review

Code that uses PostHog is defective when:
- browser or app code carries a personal API key, or initializes PostHog with anything but the project API key;
- `posthog.init` captures by default, or `posthog.opt_in_capturing()` runs without the visitor accepting;
- `posthog.identify` is called with something other than the stable identifier the backend assigns to the user, or is not called after sign-in;
- signing out does not call `posthog.reset()`;
- a branch on a feature flag reads the flag before flags have loaded, or treats the `undefined` of a flag not loaded yet as a decided value;
- `posthog-node` in a short-lived process ends without awaiting `posthog.shutdown()`.
