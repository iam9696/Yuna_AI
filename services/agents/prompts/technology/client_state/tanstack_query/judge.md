# Technology: TanStack Query review

Code that uses TanStack Query 5 is defective when:
- a hook or client method is called with v4's positional arguments instead of one options object;
- a `queryFn` uses a variable that its `queryKey` does not include;
- a `queryFn` returns `undefined`, or returns normally from a response with an error status;
- a mutation changes data that some query reads and neither invalidates that query nor writes the returned data into it;
- a `QueryClient` is created during render, or a single one is shared by several server requests;
- a query uses `cacheTime`, `keepPreviousData: true`, or `onSuccess`, `onError` or `onSettled` on `useQuery`.
