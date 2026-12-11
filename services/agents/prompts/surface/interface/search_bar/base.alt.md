# Surface: Search Bar

The input where the user writes a query and launches a search.

Responsibilities:
- Put the search field and the control that submits it inside a region exposed as search.
- Name both the field and the submit control for assistive technology, including a control that shows only an icon.
- Writing in the field never shifts focus or leaves the page. The results open on submit, through Enter or through the control.
- When suggestions appear, the arrow keys move through them, Enter picks one and Escape closes them, and the field exposes that the suggestion list is under its control.

Boundary:
- The search bar collects the query and sends it. Matching, ranking and displaying results are the job of the results surface.
