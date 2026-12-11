# Technology: Plausible

Constraints for pages tracked with Plausible Analytics:
- `plausible()` is never called while it is undefined: the queue stub from Plausible's installation snippet is in place before the first call.
- Custom events take the form `plausible(name, { props: { … } })`, and their custom properties go inside `props` as key and value pairs.
- Event names, custom properties and page URLs sent to Plausible hold no email address, phone number, name or other value identifying a person.
- The script itself sends the page views of History API navigation; those route changes get no manual page view call from the code.
- When the pages route through the URL hash, Plausible is loaded with hash-based routing turned on.
