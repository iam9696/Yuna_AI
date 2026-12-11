# Technology: CSS Modules

Stack constraints for artifacts using CSS Modules:
- One module per component: `Component.module.css`, co-located with the component.
- Class names are camelCase; no BEM, no global selectors.
- CSS variables for theming (`--accent`, `--bg`); never hardcode colors outside `:root`.
- No `@import` of non-module CSS; the build must produce no orphaned styles.
