# Technology: Plausible review

Work tracked with Plausible Analytics is defective when:
- `plausible()` can be called before it exists, with no queue stub defined ahead of the first call;
- a custom event passes its custom properties outside `props`, or sends something other than a name and a `props` object;
- an event name, custom property or page URL sent to Plausible carries an email address, phone number, name or other value that identifies a person;
- the code sends a manual page view on a History API route change that the script already counts;
- the pages route through the URL hash and Plausible is loaded without hash-based routing.
