# Surface: Tab Bar

The bar of a mobile app that switches between its top-level destinations.

Responsibilities:
- The bar holds three to five top-level destinations, and a tab never performs an action.
- Each tab has a short text label with its icon. The selected tab differs by more than color and is exposed as selected to the screen reader.
- The bar stays visible on every top-level screen, with the same tabs in the same order.

Boundary:
- A tab whose content is unavailable stays in the bar, enabled, and its screen says why the content is not there.
