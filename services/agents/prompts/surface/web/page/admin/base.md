# Surface: Admin Page

The back-office area where authorised staff manage the site's content, records and users.

Responsibilities:
- Check the signed-in user's permission for every admin page and action where the request is received. Hiding a link or a button is not access control.
- Ask for confirmation naming what and how many will change before deleting records or changing them in bulk, or make the change undoable.
- Report the result of each action (done, failed or partly done) as a status message.
- Warn the user before a session time limit ends, and let them extend it with a simple action.

Boundary:
- The admin area manages only the records and users the input declares. No management screen is added for anything else.
