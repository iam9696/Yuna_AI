# Technology: Lingui

Constraints for messages translated through Lingui 5:
- Mark messages with the macros (`Trans`, `t`, `msg`, `plural`, `select`) from `@lingui/react/macro` and `@lingui/core/macro`; the build applies the Lingui macro transform.
- The active locale's compiled catalog is loaded and activated before anything renders (`i18n.loadAndActivate({ locale, messages })`, or `i18n.load` followed by `i18n.activate`), and `I18nProvider` wraps the tree.
- Messages declared at module scope are lazy descriptors built with `msg`, translated during render through `i18n._(descriptor)` or the `t` returned by `useLingui`; the `t` macro never runs at module scope.
- Plural messages are written with the `plural` macro or the `Plural` component, using `#` for the count and including an `other` form (`plural(count, { one: "# file", other: "# files" })`).
