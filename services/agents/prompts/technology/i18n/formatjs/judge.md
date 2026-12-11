# Technology: FormatJS review

Code and messages that use FormatJS are defective when:
- a message breaks ICU MessageFormat syntax, or a plural or select has no `other` branch;
- a message is built at runtime instead of declared statically, or is declared without a `defaultMessage` or a `description`;
- a component formats messages outside an `IntlProvider`, or the provider lacks the active `locale` or that locale's `messages`;
- markup in a message is injected as HTML with `dangerouslySetInnerHTML` instead of rendered through a function per tag in `values`.
