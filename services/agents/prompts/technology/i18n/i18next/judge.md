# Technology: i18next review

Code and resources that use i18next are defective when:
- a plural message is read without `count`, its keys lack the plural category suffixes, or a key uses the legacy `_plural` suffix;
- a message placeholder is not written as `{{name}}`, or no option of the `t` call fills it;
- `interpolation.escapeValue` is `false` in an instance whose output is not rendered by React;
- a message with markup is rendered through `dangerouslySetInnerHTML` instead of `Trans`;
- a key from a non-default namespace is read with neither `useTranslation('<namespace>')` nor the `'<namespace>:key'` form.
