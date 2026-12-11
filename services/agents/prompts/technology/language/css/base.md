# Technology: CSS

Constraints for stylesheets written in CSS:
- `!important` is not used to win a conflict between rules; the conflict is settled by selector specificity or source order.
- Styles target classes: no ID selector is used for styling, and no class selector is qualified by an element type (`div.card`).
- `font-size` is set in `rem` or `em`, never in `px`.
- Spacing, borders, alignment and offsets that follow the writing direction use logical properties and values (`margin-inline-start`, `padding-block`, `inset-inline-end`, `text-align: start`) instead of left and right.
- Layout is built with flexbox or grid; `float` is used only to wrap text around an element.
