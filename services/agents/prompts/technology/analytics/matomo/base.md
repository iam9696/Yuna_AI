# Technology: Matomo

Constraints for pages measured with the Matomo JavaScript tracker:
- Tracker calls are queued with `_paq.push([...])` on the array set by `var _paq = window._paq = window._paq || [];`; no tracker method is called directly before `matomo.js` has loaded.
- `setTrackerUrl` and `setSiteId` are pushed before the tracker script is inserted, with the tracker URL and site ID the work receives; neither is invented.
- `requireConsent`, or `requireCookieConsent` when only cookies wait for consent, is pushed before `trackPageView`; `setConsentGiven` or `rememberConsentGiven` is pushed only when the visitor accepts.
- On each client-side route change, `setCustomUrl` and `setDocumentTitle` are pushed before `trackPageView`.
- `trackEvent` gets a non-empty category and a non-empty action; the name is optional, and the value, when present, is a number.
