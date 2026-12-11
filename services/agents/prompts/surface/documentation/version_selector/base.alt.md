# Surface: Version Selector

The control with which the reader switches between the software versions the documentation describes.

Responsibilities:
- The version on screen is shown by the control, and its option is the one exposed as current.
- The keyboard can operate the control, whose accessible name states that it selects the version.
- Picking an option leaves the page as it is, unless the control has said in advance that picking navigates.
- Every page of a published version keeps an address of its own that stays the same over time.

Boundary:
- Only versions with published documentation are offered, and every option reaches a page that exists.
