# Technology: Google Analytics review

Work that sends measurement to Google Analytics 4 is defective when:
- it loads `analytics.js`, calls `ga()` or sends to a `UA-` property;
- a `config` or `event` command runs before `gtag('consent', 'default', …)` has set `ad_storage`, `ad_user_data`, `ad_personalization` and `analytics_storage`, or the visitor's choice is never applied with `gtag('consent', 'update', …)`;
- a custom event name starts with something other than a letter, holds a character other than letters, digits and underscores, exceeds 40 characters or starts with `ga_`, `google_` or `firebase_`;
- an interaction a recommended event covers is sent under a custom name or without the recommended event's documented parameters;
- an event, parameter, user property, page URL or page title carries an email address, phone number, name or other value that identifies a person;
- a client-side route change produces no `page_view` or more than one, as when history-based page views and manual `page_view` events are both active.
