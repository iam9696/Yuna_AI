# Surface: Sidebar Navigation

The tree of entries next to the content through which every page of a documentation site is reached.

Responsibilities:
- The sidebar is exposed as a navigation landmark, and its accessible name differs from that of any other navigation region on the page.
- The entry for the page on screen is exposed as the current page, with a mark that is not colour alone.
- Each collapsible section is toggled by a keyboard-operable button that exposes its expanded state.
- On every page, the entries appear in the same relative order.

Boundary:
- Every entry points to a documentation page that exists; no entry is created for a page the input does not declare.
