# Technology: Nuxt

Constraints for applications built with Nuxt:
- What a page needs to render is fetched in setup through `useFetch` or `useAsyncData`; a bare `$fetch` there runs the request a second time on the client.
- Configuration at runtime comes from `useRuntimeConfig()`, and anything the client reads lives under `runtimeConfig.public`.
- `window`, `document` and other browser APIs are only touched in `onMounted`, inside `<ClientOnly>`, or in a `.client` plugin or component; server-side setup never reaches them.
- State that several components share goes through `useState` with a key; module-level `ref` and `reactive` are not created.
- Navigation from code calls `navigateTo`, and a route middleware redirects or stops by returning `navigateTo(…)` or `abortNavigation()`.
