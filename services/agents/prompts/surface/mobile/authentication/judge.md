# Surface: Mobile Authentication review

Mobile authentication is defective when:
- a credential field blocks paste, or does not declare its content type as username, current password, new password or one-time code;
- a password field has no control that shows the password as it is typed;
- a failed sign-in, account creation or recovery request tells an existing account apart from an unknown one;
- a session token or a credential is written to plain preferences, a file or a log instead of the platform's secure credential storage;
- sign-in is required before the user reaches a feature that needs an account, or features that need none are blocked without it.
