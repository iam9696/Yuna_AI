# Technology: Directus

Constraints for code that reads, writes or extends Directus:
- The SDK client is built with `createDirectus(url)` and composables such as `rest()`, `authentication()` or `staticToken()`; requests go through `client.request()` with command functions such as `readItems` or `createItem`.
- `staticToken()` is used only in server code; a browser client signs the user in through `authentication()` and carries that user's session.
- Related items the code reads are requested in `fields` with dot notation, such as `author.name` or `author.*`; without it a relational field returns only the related key.
- Filters are objects with Directus operators prefixed with an underscore, such as `_eq`, `_in` or `_contains`, combined with `_and` and `_or`.
- Images are served from `/assets/<file id>` with transformation parameters such as `width`, `height`, `fit` and `format`, or a `key` preset.
- A custom hook or endpoint is exported with `defineHook` or `defineEndpoint` from `@directus/extensions-sdk`.
