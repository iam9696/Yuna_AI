# Surface: Modal Dialog

A window laid over the page that holds back the rest of it until the window is closed.

Responsibilities:
- On opening, put focus inside the dialog; on closing, give it back to the element that opened it.
- While open, Tab and Shift+Tab cycle within it, and nothing behind it is reachable by keyboard, pointer or assistive technology.
- Escape closes it, and so does a visible control placed inside it.
- Present it to assistive technology as a modal dialog named by its visible title.

Boundary:
- A modal dialog carries a single bounded task or a single decision. Whole pages, flows of several steps and content the user must compare with the page behind stay out of it.
