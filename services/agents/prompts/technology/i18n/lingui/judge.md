# Technology: Lingui review

Code that uses Lingui 5 is defective when:
- a macro is imported from anywhere other than `@lingui/react/macro` or `@lingui/core/macro`, or the build does not run the Lingui macro transform;
- the tree renders before the active locale's catalog is loaded and activated, or outside an `I18nProvider`;
- the `t` macro is called at module scope instead of defining a lazy `msg` descriptor translated at render;
- a plural message is written without the `plural` macro or the `Plural` component, or without an `other` form.
