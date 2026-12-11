# Surface: Authentication Page

The pages where the user signs in, signs up and recovers access.

Responsibilities:
- The username or email field and the password field expose their input purpose, and accept pasting and filling by a password manager.
- Offer a control that shows the typed password before it is sent.
- Answer a failed sign-in and a recovery request the same way whether the account exists or not.
- No step asks the user to transcribe characters or solve a puzzle, unless another way without that test is offered.

Boundary:
- Only the access methods the input declares appear. No sign-up, third-party sign-in or recovery is added that the input does not declare.
