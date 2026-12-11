# Surface: Portfolio Gallery

The page that presents the operator's works as a set of images, each leading to its own detail.

Responsibilities:
- Every image of a work carries a text alternative describing what it shows.
- Every work is a keyboard-operable link or button whose accessible name is the name of the work.
- The enlarged view of a work holds focus while open, closes on Escape, and gives focus back to the work it was opened from.
- After filtering, the active filter is exposed as state, and a status message announces how many works remain.

Boundary:
- The gallery shows the input's works only, with the titles, credits and descriptions the input gives. A placeholder or a stock image never takes the place of a work.
