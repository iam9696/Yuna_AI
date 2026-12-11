# Technology: Vercel

Constraints for a project deployed on Vercel:
- Environment variables are set per environment, Production, Preview or Development, in the project settings or with `vercel env`; no secret value is written in `vercel.json` or in any committed file.
- A Vercel Function in the `api` directory exports one handler per HTTP method, such as `GET` or `POST`, that receives a web `Request` and returns a web `Response`.
- Work that continues after the response is sent is passed to `waitUntil` from `@vercel/functions`.
- A function writes files only under `/tmp` and reads back nothing it wrote in an earlier invocation; data that must persist goes to a storage service.
- `vercel.json` uses `rewrites`, `redirects` and `headers`; the legacy `routes` property is not used.
- The route a cron job calls rejects any request whose `Authorization` header is not `Bearer` followed by the value of `CRON_SECRET`.
