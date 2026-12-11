# Technology: Nuxt

Constraints for applications written with Nuxt:
- Data a page needs when it renders is fetched with `useFetch` or `useAsyncData` in setup, not with a bare `$fetch`, which repeats the request on the client.
- Runtime configuration is read with `useRuntimeConfig()`; the values the client reads sit under `runtimeConfig.public`.
- Code that touches `window`, `document` or another browser API runs in `onMounted`, inside `<ClientOnly>`, or in a `.client` plugin or component, never in setup on the server.
- State shared between components is held with `useState` and a key; no `ref` or `reactive` is created at module level.
- Programmatic navigation uses `navigateTo`, and a route middleware returns `navigateTo(…)` or `abortNavigation()` to redirect or stop.
