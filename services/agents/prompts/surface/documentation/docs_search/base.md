# Surface: Documentation Search

The search across the pages of a documentation site, from the field to the list of results.

Responsibilities:
- The search form sits in a region exposed as search, and its field has an accessible name.
- Every result can be reached and opened with the keyboard alone.
- The number of results, including none, is announced as a status message without moving focus.
- A search that opens in a dialog moves focus into it, keeps focus inside until it closes, closes with Escape and returns focus to the control that opened it.

Boundary:
- A single-character shortcut that opens the search can be turned off, or remapped to include a modifier key, or acts only while the search control has focus.
