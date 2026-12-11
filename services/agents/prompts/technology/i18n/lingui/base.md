# Technology: Lingui

Constraints for messages translated with Lingui 5:
- Messages are marked with the macros (`Trans`, `t`, `msg`, `plural`, `select`) imported from `@lingui/react/macro` and `@lingui/core/macro`, and the build runs the Lingui macro transform.
- Before rendering, the compiled catalog of the active locale is loaded and activated (`i18n.loadAndActivate({ locale, messages })`, or `i18n.load` then `i18n.activate`), and the tree is wrapped in `I18nProvider`.
- A message defined at module scope is a lazy descriptor made with `msg` and is translated at render with `i18n._(descriptor)` or the `t` of `useLingui`; the `t` macro is not called at module scope.
- A plural message is written with the `plural` macro or the `Plural` component, with `#` for the count and an `other` form (`plural(count, { one: "# file", other: "# files" })`).
