# Surface: Modal Dialog

A window over the page that blocks the rest of it until the window closes.

Responsibilities:
- Move focus into the dialog when it opens, and return it to the element that opened it when it closes.
- While it is open, keep Tab and Shift+Tab inside it; the content behind cannot be reached by keyboard, pointer or assistive technology.
- Close on Escape, and with a visible control inside the dialog.
- Expose it as a modal dialog whose accessible name is its visible title.

Boundary:
- A modal dialog holds one bounded task or one decision. A full page, a multi-step flow or content to compare with the page behind does not go in a modal.
