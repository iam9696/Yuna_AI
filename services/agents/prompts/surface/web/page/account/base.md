# Surface: Account Page

The signed-in area where the user reads and changes their own data and settings.

Responsibilities:
- Show and change only the data of the signed-in user. The user is never taken from the address or from a form field.
- Ask for the current password before changing the email, the password or another sign-in factor.
- Keep a visible sign-out control reachable from the page.
- Ask for confirmation before deleting the account or making any other change that cannot be reversed.

Boundary:
- Orders, bookings, subscriptions, saved addresses and payment methods appear only when the input declares them.
