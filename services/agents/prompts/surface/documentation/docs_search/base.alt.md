# Surface: Documentation Search

Searching through the pages of a documentation site, from the query field to the results it lists.

Responsibilities:
- The search form is inside a region exposed as search, and the field carries an accessible name.
- The keyboard alone is enough to reach any result and open it.
- How many results there are, zero included, is announced as a status message while focus stays put.
- When the search opens as a dialog, focus enters it and cannot leave until it closes; Escape closes it, and focus goes back to the control that opened it.

Boundary:
- A shortcut of one character that opens the search can be switched off, or reassigned to include a modifier key, or works only while the search control is focused.
