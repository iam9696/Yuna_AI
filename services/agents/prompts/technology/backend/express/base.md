# Technology: Express

Constraints for servers written against Express 5:
- Route paths use the Express 5 syntax: wildcards are named (`/*splat`), optional parts go in braces (`{/:param}`), and `?`, `+`, `(` and `)` are not path operators.
- No API removed in Express 5 is called: `app.del`, `req.param(name)`, `res.sendfile`, `res.json(obj, status)`, `res.send(status)` with a number as body.
- Routes that read `req.body` sit behind the body parser for their content type, `express.json()` or `express.urlencoded()`.
- Async handlers and middleware let their rejected promise reach the error handler; no wrapper or `try/catch` exists only to call `next(err)`.
- The error handler is a middleware with four parameters `(err, req, res, next)`, mounted after every route.
