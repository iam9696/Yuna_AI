# Technology: Apollo Client

Constraints for code that reads and writes GraphQL data through Apollo Client:
- Every object type without an `id` or `_id` field declares its identity with `keyFields` in the `typePolicies` of `InMemoryCache`.
- Every selection of an object type includes its key fields (`id` or the declared `keyFields`), also in the response of a mutation.
- A mutation that adds or removes objects updates the cached lists that contain them, with an `update` function on the cache (`cache.modify`, `cache.writeQuery`) or with `refetchQueries`.
- One `ApolloClient` is created outside render for the browser session and provided with `ApolloProvider`; a server render creates a new client for each request.
- A query whose data must reflect the server each time it mounts sets `fetchPolicy` to `cache-and-network` or `network-only`; the default `cache-first` answers from the cache without a request.
