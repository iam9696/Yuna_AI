# Technology: Koa review

A server written against Koa is defective when:
- a middleware calls `next()` without awaiting or returning it, or is not an `async (ctx, next)` function;
- it writes the response through `ctx.res` instead of `ctx.body`, `ctx.status` and `ctx.set`;
- a route reads `ctx.request.body` without a body-parsing middleware mounted before it;
- routes are not on a router mounted with both `router.routes()` and `router.allowedMethods()`;
- no first middleware catches errors around `await next()` into `ctx.status` and `ctx.body`, or `app.on('error')` does not log them.
