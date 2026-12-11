# Technology: Directus

Constraints for code that works with, writes to or extends Directus:
- `createDirectus(url)` builds the SDK client, composed with `rest()`, `authentication()`, `staticToken()` and the like; each request is `client.request()` given a command function such as `readItems` or `createItem`.
- Only server code uses `staticToken()`; in the browser the user signs in through `authentication()` and the client holds that user's session.
- `fields` asks for every related item the code reads, in dot notation like `author.name` or `author.*`; otherwise the relational field holds just the related key.
- Each filter is an object of underscore-prefixed Directus operators, `_eq`, `_in`, `_contains` and so on, grouped with `_and` and `_or`.
- Images come from `/assets/<file id>`, shaped by `width`, `height`, `fit` and `format` or by a `key` preset.
- Hooks and endpoints are exported through `defineHook` or `defineEndpoint` from `@directus/extensions-sdk`.
