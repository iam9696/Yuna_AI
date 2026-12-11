# Technology: Bootstrap

Constraints for interfaces that use Bootstrap 5:
- A page that uses dropdowns, popovers or tooltips has Popper loaded, either through `bootstrap.bundle`, which contains it, or as a script loaded ahead of `bootstrap.js`.
- Tooltips and popovers exist only once JavaScript creates them (`new bootstrap.Tooltip(element)`, `new bootstrap.Popover(element)`); data attributes on their own create nothing.
- The data attributes that drive Bootstrap components are in the `bs` namespace (`data-bs-toggle`, `data-bs-target`, `data-bs-dismiss`); the Bootstrap 4 forms (`data-toggle`, `data-target`, `data-dismiss`) are not used.
- Spacing, float and text alignment utilities are named with start and end as in Bootstrap 5 (`ms-*`, `me-*`, `ps-*`, `pe-*`, `float-start`, `text-end`); the Bootstrap 4 left and right names (`ml-*`, `mr-*`, `pl-*`, `pr-*`, `float-left`, `text-right`) are not used.
- Every grid column (`.col`, `.col-*`) is a direct child of a `.row`, and every `.row` is placed in a container (`.container`, `.container-fluid` or a responsive container) or in a column.
- Bootstrap's defaults change through its Sass variables and maps, overridden before it is imported, or through its `--bs-*` CSS variables; nothing in Bootstrap's own source or distributed files is edited.
