# Technology: FormatJS

Constraints for messages formatted through FormatJS and react-intl:
- Message text follows ICU MessageFormat: an argument is `{name}`, a plural is `{count, plural, one {# file} other {# files}}` and a select is `{value, select, … other {…}}`, and `#` stands for the number within a plural; no plural or select lacks its `other` branch.
- Each message is declared statically, via `FormattedMessage`, `intl.formatMessage` or `defineMessages`, as an object literal carrying `defaultMessage` and `description`.
- An `IntlProvider` holding the active `locale` and that locale's `messages` wraps the tree that formats messages.
- Markup in a message is expressed as tags inside it (`<b>…</b>`), each rendered by its own function in `values` (`b: (chunks) => <strong>{chunks}</strong>`); HTML is never injected through `dangerouslySetInnerHTML`.
