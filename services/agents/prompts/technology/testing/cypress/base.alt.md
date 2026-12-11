# Technology: Cypress

Constraints for end-to-end specs that Cypress executes:
- A spec file name ends in `.cy.ts` or `.cy.tsx` (`.cy.js` or `.cy.jsx` when there is no TypeScript), and the configuration is `cypress.config` written with `defineConfig`; since Cypress 10, `cypress.json` is not read.
- `cy` commands go into a queue and are not promises: no `await` before a `cy` command and no variable holding what it returns; the yielded value is taken in `.then()` or from an alias.
- Tests never sleep for a set time: `cy.wait` receives the alias of an intercepted request and never a number.
- Selection goes through a `data-*` attribute meant for tests or through visible text, never through styling classes, tag names or the position in the DOM.
- Every test sets up its own state, in its body or in `beforeEach`, and passes on its own; none depends on another test having run before it.
- `cy.visit` takes paths relative to `baseUrl` and opens only the application under test; any request to a third-party service is stubbed with `cy.intercept`.
