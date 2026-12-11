# Technology: TanStack Query

Constraints for server data read and written with TanStack Query 5:
- Hooks and client methods take a single options object (`useQuery({ queryKey, queryFn })`); the positional signatures of v4 are not used.
- The `queryKey` is an array that includes every variable the `queryFn` uses.
- The `queryFn` returns the data or throws: a response with an error status is thrown as an error, and `undefined` is never returned.
- A mutation invalidates the queries whose data it changes with `queryClient.invalidateQueries({ queryKey })` in `onSuccess` or `onSettled`, or writes the returned data into them with `setQueryData`.
- The `QueryClient` is never created during render: one instance for the browser session and one per request on the server, provided with `QueryClientProvider`.
- `gcTime` replaces `cacheTime`, `placeholderData: keepPreviousData` replaces `keepPreviousData: true`, and `useQuery` takes no `onSuccess`, `onError` or `onSettled`.
