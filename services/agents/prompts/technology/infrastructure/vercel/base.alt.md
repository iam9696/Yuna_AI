# Technology: Vercel

Constraints for a project that Vercel deploys:
- Each environment, Production, Preview or Development, gets its variables from the project settings or from `vercel env`; `vercel.json` and the committed files hold no secret value.
- Every Vercel Function under the `api` directory exports a handler for each HTTP method it serves, such as `GET` or `POST`, taking a web `Request` and returning a web `Response`.
- Anything still running once the response has gone out is handed to `waitUntil` from `@vercel/functions`.
- Functions write files only inside `/tmp` and never rely on reading what an earlier invocation wrote; persistent data lives in a storage service.
- Routing in `vercel.json` goes through `rewrites`, `redirects` and `headers`; there is no legacy `routes` property.
- A route invoked by a cron job refuses every request without an `Authorization` header equal to `Bearer` and the value of `CRON_SECRET`.
