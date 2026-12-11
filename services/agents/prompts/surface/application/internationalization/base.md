# Surface: Internationalization

The region that serves the interface's text and formats in the user's language and locale.

Responsibilities:
- Every user-visible string comes from the translation catalogue by key; none is written into the markup or the code.
- A sentence with variable parts is a single message with placeholders, never assembled by concatenating fragments.
- Messages that depend on a count use the plural categories of each language, not a fixed singular and plural pair.
- Dates, times, numbers and currency amounts are formatted for the active locale, never by hand.

Boundary:
- The document declares the active language, and a passage in another language is marked with its own.
