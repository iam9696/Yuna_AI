# Surface: Version Selector

The control that moves the reader between the versions of the software that the documentation covers.

Responsibilities:
- The control shows which version is being read, and the option of that version is exposed as the current one.
- The control is operable by keyboard, and its accessible name says that it chooses the version.
- Choosing an option does not change the page by itself unless the control says beforehand that it does.
- Each page of a published version has its own address, and that address does not change over time.

Boundary:
- The options are the versions whose documentation is published, and each one leads to a page that exists.
