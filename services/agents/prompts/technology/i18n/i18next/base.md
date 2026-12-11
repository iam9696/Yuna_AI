# Technology: i18next

Constraints for messages translated with i18next and react-i18next:
- A plural message is read with `t('key', { count })`, and its keys carry the plural category suffixes (`key_one`, `key_other`, and `_zero`, `_two`, `_few`, `_many` where the language has them); the `_plural` suffix of the format before i18next 21 is not used.
- Variable parts of a message are `{{name}}` placeholders filled from the options of `t` (`t('key', { name })`).
- `interpolation.escapeValue` is set to `false` only in an instance whose output React renders; any other instance keeps the default `true`.
- A message with markup or components inside is rendered with the `Trans` component (`i18nKey` and `components`), never with `dangerouslySetInnerHTML`.
- A key outside the default namespace is read through `useTranslation('<namespace>')` or written as `'<namespace>:key'`.
