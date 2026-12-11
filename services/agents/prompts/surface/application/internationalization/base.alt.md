# Surface: Internationalization

The region that delivers the interface's text and formats in the language and locale of the user.

Responsibilities:
- Each string the user reads is looked up by key in the translation catalogue; no string is hard-written in markup or code.
- A sentence holding variable values is one message with placeholders; it is never built by joining fragments.
- A message driven by a count follows the plural categories of its language, not one singular form and one plural form.
- Dates, times, numbers and amounts of money follow the active locale's formats, never a hand-made format.

Boundary:
- The active language is declared on the document, and any passage in a different language carries its own declaration.
