# Technology: Supabase review

Code that uses Supabase is defective when:
- a table in a schema exposed through the Data API has row level security off, or a policy lets a role reach operations or rows it may not;
- code served to a browser or shipped in an app holds the `service_role` key or a secret key;
- server code decides access from the session `getSession()` returns instead of from `supabase.auth.getUser()`;
- server-rendered code imports an `@supabase/auth-helpers` package instead of `@supabase/ssr`;
- a supabase-js call uses `data` without checking the `error` returned beside it;
- a realtime channel stays subscribed after the component or task that opened it ends.
