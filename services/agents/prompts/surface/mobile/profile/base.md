# Surface: Mobile Profile

The screen of a mobile app where the signed-in user sees and edits their own account.

Responsibilities:
- Each editable field about the user declares the purpose of its value, such as name, email, phone or address.
- Changing the email, the phone or the password asks the user to authenticate again first.
- Sign out is reachable from the profile, ends the session on the server and clears the account's tokens and cached data from the device.

Boundary:
- The user can start the deletion of the account from inside the app.
