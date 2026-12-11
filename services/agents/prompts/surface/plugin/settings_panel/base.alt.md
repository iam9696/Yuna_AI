# Surface: Plugin Settings Panel

The panel, within the host, where the user sets the options that belong to the plugin.

Responsibilities:
- The options survive restarts and plugin updates, kept in the storage the host offers for them.
- Every value is checked before saving; an invalid value is not saved, its field tells what is wrong, and the value before it remains.
- Each control shows a label, and the label is part of the control's accessible name.

Boundary:
- Secret options, such as keys or tokens, are masked in the panel and are never kept with the plain settings.
