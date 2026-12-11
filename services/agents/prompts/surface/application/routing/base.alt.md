# Surface: Routing

The region that ties addresses to views and carries the user from one view to another.

Responsibilities:
- Every reachable view has an address of its own, and loading that address straight away displays the view.
- Back and forward in the browser step through the views in the order they were visited.
- Every view gives the document a title that names it.
- When the view changes without a full page load, focus goes to the beginning of the new view.

Boundary:
- An address that matches no view displays the not-found view with a not-found status, never a success.
