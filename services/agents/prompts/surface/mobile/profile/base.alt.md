# Surface: Mobile Profile

The mobile screen where the signed-in user looks at and changes their own account.

Responsibilities:
- Every editable field about the user states what its value is for, such as name, email, phone or address.
- Before the email, the phone or the password changes, the user authenticates once more.
- The profile gives access to sign out, which ends the session on the server and removes the account's tokens and cached data from the device.

Boundary:
- Deleting the account is something the user can begin without leaving the app.
