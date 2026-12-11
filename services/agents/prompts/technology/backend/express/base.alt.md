# Technology: Express

Constraints for servers that run on Express 5:
- Paths follow Express 5: every wildcard has a name (`/*splat`), optional segments are wrapped in braces (`{/:param}`), and `?`, `+`, `(` and `)` carry no path meaning.
- The code calls none of the APIs Express 5 removed: `app.del`, `req.param(name)`, `res.sendfile`, `res.json(obj, status)`, or `res.send(status)` with a numeric body.
- Every route that reads `req.body` comes after the parser of its content type, `express.json()` or `express.urlencoded()`.
- A rejected promise from an async handler or middleware goes straight to the error handler; no wrapper or `try/catch` is written just to forward it with `next(err)`.
- Error handling is one middleware with the four parameters `(err, req, res, next)`, registered after all routes.
