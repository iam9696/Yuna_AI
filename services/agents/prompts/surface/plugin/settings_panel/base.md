# Surface: Plugin Settings Panel

The panel inside the host where the user changes the plugin's own options.

Responsibilities:
- Options persist across restarts and updates of the plugin, in the storage the host provides for them.
- Each value is validated before it is saved; an invalid one is not saved, the field says what is wrong and the previous value stays.
- Every control has a visible label, and its accessible name contains that label.

Boundary:
- A secret option (a key or a token) is masked in the panel and never stored among the plain settings.
