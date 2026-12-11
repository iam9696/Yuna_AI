# Technology: Vercel review

A project deployed on Vercel is defective when:
- a secret value is written in `vercel.json` or in a committed file instead of in the project's environment variables;
- a function in the `api` directory does not export per-method handlers that take a web `Request` and return a web `Response`;
- work left running after the response is not passed to `waitUntil`;
- a function writes outside `/tmp`, or reads back a file it expects an earlier invocation to have left;
- `vercel.json` uses the legacy `routes` property;
- a cron route answers a request whose `Authorization` header is not `Bearer` and the value of `CRON_SECRET`.
