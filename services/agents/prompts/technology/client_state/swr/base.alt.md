# Technology: SWR

Constraints for server data fetched with SWR 2:
- To hold a request back, the key of `useSWR` is `null` or a function returning `null`; the hook call is never placed under a condition.
- An error status in the response makes the fetcher throw; the hook's `error` is what the fetcher threw.
- Every argument the fetcher needs is part of the key; an array key arrives at the fetcher as a single argument, destructured in its signature (`([url, id]) => …`).
- After a write to the server, the keys reading the changed data are revalidated or updated through `mutate(key)`, the hook's bound `mutate`, or `useSWRMutation`.
