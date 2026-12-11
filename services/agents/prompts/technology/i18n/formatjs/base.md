# Technology: FormatJS

Constraints for messages formatted with FormatJS and react-intl:
- Messages use ICU MessageFormat: `{name}` for an argument, `{count, plural, one {# file} other {# files}}` and `{value, select, … other {…}}`, with `#` for the number inside a plural; every plural and select carries an `other` branch.
- Every message is declared statically, through `FormattedMessage`, `intl.formatMessage` or `defineMessages`, as an object literal with a `defaultMessage` and a `description`.
- The tree that formats messages is wrapped in `IntlProvider` with the active `locale` and the `messages` of that locale.
- Markup inside a message is written as tags in the message (`<b>…</b>`) and rendered through a function per tag in `values` (`b: (chunks) => <strong>{chunks}</strong>`), never as HTML injected with `dangerouslySetInnerHTML`.
