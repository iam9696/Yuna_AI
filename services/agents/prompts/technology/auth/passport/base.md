# Technology: Passport

Constraints for code that authenticates with Passport:
- `passport.session()`, or `passport.authenticate('session')`, is mounted after the session middleware and before the routes that read `req.user`.
- `serializeUser` stores only the user id in the session; `deserializeUser` loads the user from that id.
- A strategy's verify function calls `done(null, user)` on success, `done(null, false, info)` on wrong credentials, and `done(err)` only for an error of the server.
- `req.logout` and `req.login` are called with a callback that handles the error and then responds.
- Routes authenticated by a bearer token call `passport.authenticate` with `session: false`.
