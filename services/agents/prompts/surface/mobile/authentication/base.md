# Surface: Mobile Authentication

The screens of a mobile app where the user signs in, creates an account and recovers access.

Responsibilities:
- Credential fields accept paste and declare their content type: username, current password, new password or one-time code.
- A password field offers a control that shows the password as it is typed.
- A failed sign-in, account creation or recovery request gives the same message whether the account exists or not.
- Session tokens and credentials are kept only in the platform's secure credential storage, never in plain preferences, files or logs.

Boundary:
- Sign-in is asked for only when the user reaches a feature that needs an account; what needs none works without signing in.
