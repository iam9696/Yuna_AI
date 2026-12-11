# Technology: Express review

A server written against Express 5 is defective when:
- a route path has an unnamed wildcard, an optional part outside braces, or `?`, `+`, `(` or `)` used as a path operator;
- it calls `app.del`, `req.param(name)`, `res.sendfile`, `res.json(obj, status)` or `res.send(status)` with a number as body;
- a route reads `req.body` without the parser of its content type mounted before it;
- an async handler or middleware is wrapped, or carries a `try/catch`, only to forward its error with `next(err)`;
- the error handler does not take four parameters or is mounted before a route.
