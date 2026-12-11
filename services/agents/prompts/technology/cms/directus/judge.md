# Technology: Directus review

Code that reads, writes or extends Directus is defective when:
- it builds the client or makes requests without `createDirectus`, its composables and `client.request()` with command functions;
- `staticToken()` appears in code served to a browser;
- it reads related items that its `fields` do not request in dot notation;
- a filter does not use the underscore-prefixed Directus operators;
- an image is served from anything other than `/assets/<file id>`, or is resized outside its transformation parameters or presets;
- a hook or endpoint extension is not exported with `defineHook` or `defineEndpoint`.
