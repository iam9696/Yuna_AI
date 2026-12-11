# Surface: Search Bar

The field where the user types a query and starts a search.

Responsibilities:
- Place the search field and its submit control in a region exposed as search.
- Give the field and its submit control each an accessible name, also when the control shows only an icon.
- Typing in the field never moves focus or navigates away. Going to the results happens on submit, by Enter or by the control.
- Suggestions, when shown, are reached with the arrow keys, chosen with Enter and closed with Escape, and the field exposes that it controls the suggestion list.

Boundary:
- The search bar takes and submits the query. Matching, ranking and showing results belong to the results surface.
