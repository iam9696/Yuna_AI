# Surface: Admin Page

The back-office area in which authorised staff look after the site's content, records and users.

Responsibilities:
- Verify, where each request arrives, that the signed-in user holds the permission for that admin page or action. A hidden link or button grants or denies nothing.
- Before records are deleted or changed in bulk, require a confirmation that states what and how many will change, or allow the change to be undone.
- After each action, announce its outcome (done, failed or partly done) as a status message.
- Alert the user before a session time limit runs out, and offer a simple action that extends it.

Boundary:
- The admin area handles only the records and users the input declares. It gains no management screen for anything beyond them.
