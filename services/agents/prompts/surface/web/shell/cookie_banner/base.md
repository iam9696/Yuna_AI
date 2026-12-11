# Surface: Cookie Banner

The notice the site shows on arrival to collect the visitor's consent choice.

Responsibilities:
- Each choice is a button whose visible text says what it does, and its accessible name contains that visible text.
- Every control of the banner is reachable and operable by keyboard.
- A banner that blocks the page is a modal dialog: focus moves into it, stays inside while it is open, and returns to the page when it closes.
- At a width of 320 CSS pixels, every choice in the banner is reachable without scrolling in two directions.

Boundary:
- While it sits over the page, the banner never fully hides the element that has keyboard focus.
