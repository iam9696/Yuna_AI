# Technology: Supabase

Constraints for code that uses Supabase and supabase-js:
- Every table in a schema exposed through the Data API has row level security enabled, with policies only for the operations and rows each role may reach.
- The `service_role` key, or a secret key, bypasses row level security and is used only in server code; client code uses the anon key or a publishable key.
- Server code takes the user from `supabase.auth.getUser()`, which validates the token with the Auth server, never from the session `getSession()` returns.
- Server-rendered code creates its clients with `createServerClient` and `createBrowserClient` from `@supabase/ssr`; the `@supabase/auth-helpers` packages are not used.
- Every supabase-js call checks the `error` it returns beside `data` before using the data; the client returns errors instead of throwing them.
- A realtime channel is removed with `supabase.removeChannel` when the component or task that subscribed to it ends.
