# Technology: TanStack Query

Constraints for server data fetched and changed with TanStack Query 5:
- Every hook and client method receives one options object (`useQuery({ queryKey, queryFn })`); v4's positional signatures do not appear.
- Each `queryKey` is an array holding all the variables its `queryFn` reads.
- A `queryFn` either returns data or throws: an error status in the response becomes a thrown error, and the function never returns `undefined`.
- After a mutation, the queries reading the data it changed are invalidated with `queryClient.invalidateQueries({ queryKey })` from `onSuccess` or `onSettled`, or receive the returned data through `setQueryData`.
- No `QueryClient` is built during render: the browser session has one instance, each server request has its own, and `QueryClientProvider` supplies it.
- Use `gcTime`, not `cacheTime`, and `placeholderData: keepPreviousData`, not `keepPreviousData: true`; `useQuery` receives no `onSuccess`, `onError` or `onSettled`.
