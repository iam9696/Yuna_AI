# Technology: Matomo

Constraints for pages tracked with the Matomo JavaScript tracker:
- Every tracker call enters the queue through `_paq.push([...])`, on the array that `var _paq = window._paq = window._paq || [];` sets; the tracker's methods are not called directly while `matomo.js` is still loading.
- Before the tracker script is inserted, `setTrackerUrl` and `setSiteId` are pushed, carrying the tracker URL and site ID given to the work; no value is made up.
- `trackPageView` comes after `requireConsent`, or after `requireCookieConsent` when only cookies wait for consent; `setConsentGiven` or `rememberConsentGiven` is pushed at the visitor's acceptance and at no other moment.
- A client-side route change pushes `setCustomUrl` and `setDocumentTitle` ahead of `trackPageView`.
- Each `trackEvent` call has a non-empty category and a non-empty action; a name may be added, and a value, if added, is a number.
