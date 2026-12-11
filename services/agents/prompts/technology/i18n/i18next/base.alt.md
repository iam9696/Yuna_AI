# Technology: i18next

Constraints for messages translated through i18next and react-i18next:
- Plural messages go through `t('key', { count })`, with keys suffixed by plural category (`key_one`, `key_other`, plus `_zero`, `_two`, `_few`, `_many` for languages that use them); the `_plural` suffix of the pre-21 format does not appear.
- The variable parts of a message are `{{name}}` placeholders, and the options passed to `t` supply them (`t('key', { name })`).
- `interpolation.escapeValue` becomes `false` only for an instance whose output is rendered by React; every other instance leaves it at its default, `true`.
- Messages containing markup or components are rendered by the `Trans` component (`i18nKey` with `components`); `dangerouslySetInnerHTML` is never used for them.
- Keys from a namespace other than the default one are read via `useTranslation('<namespace>')` or written `'<namespace>:key'`.
