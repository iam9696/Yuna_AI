# Technology: Apollo Client

Constraints for code that reads and writes GraphQL data with Apollo Client:
- An object type that has no `id` or `_id` field gets its identity from `keyFields` in the `typePolicies` passed to `InMemoryCache`.
- Each selection of an object type asks for its key fields (`id` or the `keyFields` declared for it), mutation responses included.
- A mutation that creates or deletes objects brings the cached lists holding them up to date, through an `update` function on the cache (`cache.modify`, `cache.writeQuery`) or through `refetchQueries`.
- The browser session has a single `ApolloClient`, built outside render and passed down with `ApolloProvider`; on the server, each request builds its own client.
- A query that must show server data on every mount uses `fetchPolicy` `cache-and-network` or `network-only`; with the default `cache-first`, a cached answer is served and no request is made.
