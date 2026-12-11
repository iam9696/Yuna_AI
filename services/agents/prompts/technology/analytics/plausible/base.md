# Technology: Plausible

Constraints for pages measured with Plausible Analytics:
- No call to `plausible()` runs before the function exists: the queue stub of Plausible's installation snippet is defined before the first call.
- A custom event is sent as `plausible(name, { props: { … } })`, with its custom properties inside `props` as key and value pairs.
- No event name, custom property or page URL sent to Plausible carries an email address, phone number, name or other value that identifies a person.
- Page views of History API navigation are sent by the script itself; the code adds no manual page view call on those route changes.
- Pages that route through the URL hash load Plausible with hash-based routing enabled.
