# Technology: Bootstrap

Constraints for interfaces built with Bootstrap 5:
- Pages with dropdowns, popovers or tooltips load Popper: they use `bootstrap.bundle`, which includes it, or load Popper before `bootstrap.js`.
- Every tooltip and popover is initialized in JavaScript (`new bootstrap.Tooltip(element)`, `new bootstrap.Popover(element)`); its data attributes alone do not create it.
- Data attributes of Bootstrap components carry the `bs` namespace (`data-bs-toggle`, `data-bs-target`, `data-bs-dismiss`), never the Bootstrap 4 names (`data-toggle`, `data-target`, `data-dismiss`).
- Spacing, float and text alignment utilities use the start and end names of Bootstrap 5 (`ms-*`, `me-*`, `ps-*`, `pe-*`, `float-start`, `text-end`), never the left and right names of Bootstrap 4 (`ml-*`, `mr-*`, `pl-*`, `pr-*`, `float-left`, `text-right`).
- Grid columns (`.col`, `.col-*`) are direct children of a `.row`, and each `.row` sits inside a container (`.container`, `.container-fluid` or a responsive container) or inside a column.
- Bootstrap is customized by overriding its Sass variables and maps before importing it, or its `--bs-*` CSS variables; Bootstrap's own source and distributed files are never edited.
