# Technology: Koa

Constraints for servers that run on Koa:
- Each middleware is `async (ctx, next)` and awaits or returns `next()` every time the rest of the chain has to run.
- Responses are written with `ctx.body`, `ctx.status` and `ctx.set`, and nothing writes to `ctx.res` itself.
- A body-parsing middleware, `@koa/bodyparser` or similar, comes before every route that reads `ctx.request.body`.
- A router such as `@koa/router` holds the routes and is mounted twice: `app.use(router.routes())` and `app.use(router.allowedMethods())`.
- Error handling is the first middleware: a `try/catch` around `await next()` that sets `ctx.status` and `ctx.body`, with `app.on('error')` logging the error.
