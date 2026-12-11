# Technology: Google Analytics

Constraints for pages that send measurement to Google Analytics 4:
- Measurement goes to a Google Analytics 4 property through the Google tag (`gtag.js`); no `analytics.js`, no `ga()` call and no `UA-` property.
- `gtag('consent', 'default', …)` sets `ad_storage`, `ad_user_data`, `ad_personalization` and `analytics_storage` before any `config` or `event` command, and `gtag('consent', 'update', …)` applies the visitor's choice when it is made.
- Custom event names start with a letter, contain only letters, digits and underscores, are at most 40 characters long and never start with `ga_`, `google_` or `firebase_`.
- An interaction a recommended event covers is sent under that event's name with its documented parameters, never under a custom name.
- No event, parameter, user property, page URL or page title carries an email address, phone number, name or any other value that identifies a person.
- Each client-side route change produces exactly one `page_view`: either enhanced measurement's history-based page views, or manual `page_view` events with `send_page_view: false` in the config, never both.
