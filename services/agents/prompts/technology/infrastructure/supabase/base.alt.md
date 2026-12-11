# Technology: Supabase

Constraints for code written against Supabase and supabase-js:
- Row level security is on for every table of a schema the Data API exposes, and its policies cover only the operations and rows each role is allowed.
- Only server code holds the `service_role` key or a secret key, which skip row level security; client code works with the anon key or a publishable key.
- On the server, the user comes from `supabase.auth.getUser()`, which checks the token against the Auth server; the session from `getSession()` is never the source.
- Code rendered on the server builds its clients through `createServerClient` and `createBrowserClient` of `@supabase/ssr`; no `@supabase/auth-helpers` package is used.
- The `error` that each supabase-js call returns next to `data` is checked before the data is used; the client hands errors back rather than throwing.
- When the component or task subscribed to a realtime channel ends, `supabase.removeChannel` removes that channel.
