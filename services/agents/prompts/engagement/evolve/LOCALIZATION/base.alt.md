# Engagement: LOCALIZATION

A product that already runs is being adapted to further languages and locales; its function is left as it is.

What this makes true:
- Localizing changes the language and the locale conventions, never the function: the product works the same way in every locale.
- Every user-visible text sits in a resource per locale, under the same keys in all of them. The source locale keeps its text word for word.
- Dates, numbers, currencies and plural forms take the rules of their locale, never a hand-written format.
- Every locale is named by a BCP 47 language tag.

What is out of scope by construction:
- New features or design changes that come along with the translation.
