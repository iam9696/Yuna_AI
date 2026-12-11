# Technology: Apollo Client review

Code that uses Apollo Client is defective when:
- an object type without an `id` or `_id` field is stored in the cache with no `keyFields` declared for it in the `typePolicies` of `InMemoryCache`;
- a query or a mutation response selects an object type without its key fields;
- a mutation adds or removes objects and neither an `update` function on the cache nor `refetchQueries` brings the cached lists that contain them up to date;
- an `ApolloClient` is created during render, more than one serves the same browser session, or one client is shared by several server requests;
- a query whose data must reflect the server on every mount keeps the default `cache-first` policy.
