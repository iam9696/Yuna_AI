# Technology: Google Analytics

Constraints for pages measured with Google Analytics 4:
- The Google tag (`gtag.js`) sends the measurement to a Google Analytics 4 property; `analytics.js`, `ga()` calls and `UA-` properties are not used.
- Before the first `config` or `event` command, `gtag('consent', 'default', …)` sets `ad_storage`, `ad_user_data`, `ad_personalization` and `analytics_storage`; the visitor's choice is applied with `gtag('consent', 'update', …)` at the moment it is made.
- A custom event name begins with a letter, holds only letters, digits and underscores, has 40 characters or fewer and does not begin with `ga_`, `google_` or `firebase_`.
- When a recommended event covers an interaction, that interaction is sent with the recommended name and its documented parameters, not with a custom name.
- Events, parameters, user properties, page URLs and page titles carry no email address, phone number, name or other value that identifies a person.
- A client-side route change yields one `page_view` and only one: history-based page views from enhanced measurement, or manual `page_view` events with `send_page_view: false` in the config, not both at once.
