# Technology: Passport review

Code that authenticates with Passport is defective when:
- `passport.session()` or `passport.authenticate('session')` is mounted before the session middleware, or after a route that reads `req.user`;
- `serializeUser` stores the whole user, or anything other than its id, in the session;
- a verify function reports wrong credentials with `done(err)`, or a server error as `done(null, false)`;
- `req.logout` or `req.login` is called without a callback that handles the error;
- a bearer-token route calls `passport.authenticate` without `session: false`.
