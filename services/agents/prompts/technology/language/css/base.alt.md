# Technology: CSS

Constraints for CSS stylesheets:
- A conflict between rules is resolved through specificity or the order of the rules, never by adding `!important`.
- Selectors aim at classes: an ID never serves as a styling hook, and a class is never tied to an element type (`div.card`).
- Every `font-size` uses `rem` or `em`; `px` is not a unit for it.
- What depends on the writing direction (spacing, borders, alignment, offsets) is written with logical properties and values (`margin-inline-start`, `padding-block`, `inset-inline-end`, `text-align: start`), not with left and right.
- Flexbox or grid lays things out; `float` appears only to let text flow around an element.
