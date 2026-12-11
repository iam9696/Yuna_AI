# Technology: Matomo review

Work tracked with the Matomo JavaScript tracker is defective when:
- it calls a tracker method directly before `matomo.js` has loaded, or pushes to `_paq` before `var _paq = window._paq = window._paq || [];`;
- `setTrackerUrl` or `setSiteId` is missing, pushed after the tracker script, or carries a tracker URL or site ID the work did not receive;
- `trackPageView` runs without `requireConsent` or `requireCookieConsent` pushed before it, or consent is given in code without the visitor accepting;
- a client-side route change calls `trackPageView` without first pushing `setCustomUrl` and `setDocumentTitle`;
- a `trackEvent` call lacks a non-empty category or action, or passes a value that is not a number.
