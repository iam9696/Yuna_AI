# Surface: In-App Message

The message the product shows inside itself to the user who is using it: banners, inline notices, toasts and the notification inbox.

Responsibilities:
- A message never hides the element that holds the keyboard focus.
- A status message is announced to assistive technology without moving the focus.
- A message that carries an action does not close on its own.

Boundary:
- Text that comes from users or other systems is shown as text, never interpreted as markup.
