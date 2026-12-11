# Surface: Layout

The structural shell every page is composed inside: document scaffolding,
navigation, header and footer, shared regions.

Responsibilities:
- Establish a single, consistent structure that page-level surfaces slot into.
- Own global metadata, document language, and the top-level navigation contract.
- Keep shared regions genuinely shared: a per-page exception here becomes a
  precedent every later page inherits.

Boundary:
- It hosts content; it does not produce it. A layout that knows about a specific
  page's data has absorbed that page's responsibility.
- Page-specific behavior belongs to the page, even when it is convenient to hoist.
