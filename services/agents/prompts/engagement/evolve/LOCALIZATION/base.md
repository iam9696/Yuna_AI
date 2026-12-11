# Engagement: LOCALIZATION

A running product is being adapted to more languages and locales; what it does stays as it is.

What this makes true:
- Localization changes language and locale conventions, not function: the product behaves the same in every locale.
- User-visible text lives in per-locale resources, with the same keys in every locale. The source locale keeps its exact text.
- Dates, numbers, currencies and plural forms follow each locale's rules, never a format written by hand.
- Each locale is identified by a BCP 47 language tag.

What is out of scope by construction:
- New features or design changes arriving together with the translation.
