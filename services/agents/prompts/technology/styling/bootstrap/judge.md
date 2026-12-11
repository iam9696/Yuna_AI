# Technology: Bootstrap review

An interface built with Bootstrap 5 is defective when:
- a page uses dropdowns, popovers or tooltips without `bootstrap.bundle` and without Popper loaded before `bootstrap.js`;
- a tooltip or popover is marked in the markup but never initialized with `bootstrap.Tooltip` or `bootstrap.Popover`;
- a component is driven by a Bootstrap 4 data attribute (`data-toggle`, `data-target`, `data-dismiss`) instead of its `data-bs-*` name;
- the markup uses a Bootstrap 4 left or right utility (`ml-*`, `mr-*`, `pl-*`, `pr-*`, `float-left`, `text-right`) instead of its start or end name;
- a grid column is not a direct child of a `.row`, or a `.row` sits outside any container or column;
- Bootstrap's own source or distributed files are edited, or its Sass variables are overridden after it is imported.
