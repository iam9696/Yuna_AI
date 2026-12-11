# Technology: Passport

Constraints for code that signs users in with Passport:
- The session middleware comes first, then `passport.session()` (or `passport.authenticate('session')`), then the routes that read `req.user`.
- The session keeps the user id and nothing more: `serializeUser` writes it and `deserializeUser` reads the user back from it.
- In a verify function, success is `done(null, user)`, wrong credentials are `done(null, false, info)`, and `done(err)` is kept for server errors.
- Every `req.logout` and `req.login` receives a callback that deals with the error before the response is sent.
- Bearer-token routes pass `session: false` to `passport.authenticate`.
