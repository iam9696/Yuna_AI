# Technology: Remix

Constraints for applications built with Remix 2:
- What a route renders is loaded by the `loader` of its route module, on the server, and read in the component through `useLoaderData`.
- Every write goes to the route's `action`, sent by a `<Form>` with a non-GET method or by a fetcher, after which the page's loaders revalidate.
- Code that must stay out of the browser bundle lives in a module named with `.server`, imported only from loader and action code.
- `meta` is exported as a function returning an array of descriptor objects.
- An error in a route is shown by the exported `ErrorBoundary`, which gets the error from `useRouteError`; there is no `CatchBoundary`.
