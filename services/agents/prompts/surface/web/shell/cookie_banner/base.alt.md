# Surface: Cookie Banner

The notice shown when the visitor arrives, where the consent choice is made.

Responsibilities:
- Every choice is a button: its visible text states its effect, and that text is part of its accessible name.
- The keyboard reaches and operates each control in the banner.
- When the banner blocks the page, it is a modal dialog: focus enters it, cannot leave it while it is open, and goes back to the page once it closes.
- At 320 CSS pixels wide, each choice can be reached without scrolling both horizontally and vertically.

Boundary:
- Lying over the page, the banner never covers the whole of the element that holds keyboard focus.
