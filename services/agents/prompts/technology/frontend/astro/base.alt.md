# Technology: Astro

Constraints for sites built with Astro:
- The script inside the `---` fences of a component is server code: it does not reach for `window`, `document` or any other browser API, and what runs in the browser sits in a `<script>` tag.
- A framework component meant to be interactive gets a `client:*` directive (`client:load`, `client:idle`, `client:visible`, `client:media` or `client:only`); a component without one becomes static HTML.
- Every prerendered page with a dynamic route segment exports `getStaticPaths`, returning all the `params` values to build.
- A local image is imported and rendered through `Image` or `Picture` from `astro:assets`, and it has `alt`.
- In client code, only environment variables prefixed with `PUBLIC_` are read; unprefixed values stay in server code.
