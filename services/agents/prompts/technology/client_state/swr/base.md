# Technology: SWR

Constraints for server data read with SWR 2:
- A request that must wait passes `null`, or a function that returns `null`, as the key of `useSWR`; the hook itself is never called conditionally.
- The fetcher throws when the response has an error status; what it throws is the `error` of the hook.
- The key holds every argument the fetcher needs; an array key reaches the fetcher as one argument and is destructured there (`([url, id]) => …`).
- A write to the server revalidates or updates the keys whose data it changes, with `mutate(key)`, the bound `mutate` of the hook, or `useSWRMutation`.
