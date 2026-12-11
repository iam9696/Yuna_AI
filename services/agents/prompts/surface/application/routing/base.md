# Surface: Routing

The region that maps addresses to views and moves the user between them.

Responsibilities:
- Each view the user can reach has its own address, and opening that address directly shows that view.
- The browser's back and forward move between views in the order the user visited them.
- Each view sets a document title that names it.
- After a navigation without a full page load, focus moves to the start of the new view.

Boundary:
- An unknown address shows the not-found view and answers with a not-found status, never with a success.
