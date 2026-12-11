# Technology: Nuxt review

An application written with Nuxt is defective when:
- data a page needs when it renders is fetched in setup with a bare `$fetch` instead of `useFetch` or `useAsyncData`;
- configuration is read some other way than `useRuntimeConfig()`, or client code reads a key outside `runtimeConfig.public`;
- setup that runs on the server touches `window`, `document` or another browser API outside `onMounted`, `<ClientOnly>` or a `.client` plugin or component;
- shared state is held in a `ref` or `reactive` created at module level instead of `useState` with a key;
- programmatic navigation bypasses `navigateTo`, or a route middleware redirects or stops without returning `navigateTo(…)` or `abortNavigation()`.
