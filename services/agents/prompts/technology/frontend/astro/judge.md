# Technology: Astro review

A site written with Astro is defective when:
- the component script between the `---` fences reads `window`, `document` or another browser API;
- a framework component that must be interactive has no `client:*` directive;
- a prerendered page with a dynamic route segment does not export `getStaticPaths`, or its `getStaticPaths` leaves out a `params` value the site links to;
- a local image is rendered with a plain `<img>` instead of `Image` or `Picture` from `astro:assets`, or without `alt`;
- client code reads an environment variable whose name does not start with `PUBLIC_`.
