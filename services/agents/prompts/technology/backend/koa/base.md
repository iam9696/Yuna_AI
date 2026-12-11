# Technology: Koa

Constraints for servers written against Koa:
- Middleware is an `async (ctx, next)` function that awaits, or returns, `next()` whenever the downstream middleware must run.
- The response is set through `ctx.body`, `ctx.status` and `ctx.set`; `ctx.res` is not written to directly.
- Routes that read `ctx.request.body` sit behind a body-parsing middleware such as `@koa/bodyparser`.
- Routes are declared on a router such as `@koa/router`, mounted with `app.use(router.routes())` and `app.use(router.allowedMethods())`.
- The first middleware wraps `await next()` in `try/catch` and turns the error into `ctx.status` and `ctx.body`; `app.on('error')` logs it.
