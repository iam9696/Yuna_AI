# Technology: Astro

Constraints for sites written with Astro:
- The component script between the `---` fences runs on the server and never touches `window`, `document` or another browser API; browser code goes in a `<script>` tag.
- A framework component that must be interactive carries a `client:*` directive (`client:load`, `client:idle`, `client:visible`, `client:media` or `client:only`); without one it ships as static HTML.
- A prerendered page with a dynamic route segment exports `getStaticPaths`, which returns every `params` value to build.
- Local images are imported and rendered with the `Image` or `Picture` component of `astro:assets`, with an `alt` attribute.
- Client code reads only environment variables whose name starts with `PUBLIC_`; values without the prefix are read only in server code.
