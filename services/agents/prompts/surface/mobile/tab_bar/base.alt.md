# Surface: Tab Bar

The bar a mobile app uses to move between its top-level destinations.

Responsibilities:
- Between three and five top-level destinations sit in the bar, and tapping a tab never triggers an action.
- Every tab carries a short text label next to its icon. Something other than color marks the selected tab, and the screen reader is told it is selected.
- On each top-level screen the bar remains in view, with the same tabs in the same order.

Boundary:
- When the content of a tab is unavailable, the tab remains in the bar and enabled, and its screen explains why the content is missing.
