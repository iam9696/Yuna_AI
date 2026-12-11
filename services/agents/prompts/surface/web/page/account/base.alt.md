# Surface: Account Page

The area behind sign-in where the user views and edits their own data and preferences.

Responsibilities:
- Read and edit the data of the signed-in user and of no one else. Which user it is never comes from the address or from a form field.
- Require the current password before the email, the password or another sign-in factor changes.
- Make a visible sign-out control reachable from the page.
- Require confirmation before the account is deleted or any other change that cannot be undone takes effect.

Boundary:
- Orders, bookings, subscriptions, saved addresses and payment methods are present only when the input declares them.
