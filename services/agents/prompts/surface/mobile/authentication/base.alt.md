# Surface: Mobile Authentication

The part of a mobile app where the user signs in, signs up and gets access back.

Responsibilities:
- Every credential field allows paste and states its content type: username, current password, new password or one-time code.
- Each password field has a control that reveals the password while it is typed.
- Sign-in, sign-up and recovery answer a failed request with one message, the same for an existing account as for an unknown one.
- Credentials and session tokens live only in the secure credential storage of the platform; plain preferences, files and logs never hold them.

Boundary:
- The app asks for sign-in at the first feature that needs an account, not earlier; features without that need work signed out.
