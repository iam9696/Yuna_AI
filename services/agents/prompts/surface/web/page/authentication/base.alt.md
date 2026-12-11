# Surface: Authentication Page

The pages through which the user signs in, creates an account and regains access.

Responsibilities:
- The username or email field and the password field declare their input purpose, and let the user paste or a password manager fill them.
- Provide a control that reveals the typed password before it is submitted.
- Give the same answer to a failed sign-in and to a recovery request, whether or not the account exists.
- No step makes the user copy characters or solve a puzzle, unless an alternative way without that test is available.

Boundary:
- The pages carry only the access methods the input declares. Sign-up, third-party sign-in or recovery that the input does not declare is never added.
