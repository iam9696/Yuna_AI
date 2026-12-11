# Technology: Remix

Constraints for applications written with Remix 2:
- Route data comes from the route module's `loader`, which runs on the server, and the component reads it with `useLoaderData`.
- Mutations go through the route's `action`, submitted with a `<Form>` with a non-GET method or with a fetcher, and the page's loaders revalidate after it.
- A module that must never reach the browser bundle carries `.server` in its name and is imported only by loader and action code.
- The `meta` export returns an array of descriptor objects.
- Route errors render through the exported `ErrorBoundary`, which reads the error with `useRouteError`; `CatchBoundary` is not used.
