# Technology: Remix review

An application written with Remix 2 is defective when:
- a route fetches the data it renders from the component instead of its `loader`, or reads loader data some other way than `useLoaderData`;
- a mutation bypasses the route's `action`, or is not submitted with a non-GET `<Form>` or a fetcher;
- a module that must never reach the browser bundle lacks `.server` in its name, or a `.server` module is imported from client code;
- a `meta` export returns an object instead of an array of descriptors;
- a route module exports `CatchBoundary`, or its `ErrorBoundary` reads the error some other way than `useRouteError`.
