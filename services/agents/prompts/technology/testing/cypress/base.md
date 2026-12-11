# Technology: Cypress

Constraints for end-to-end specs run with Cypress:
- Spec files end in `.cy.ts` or `.cy.tsx` (`.cy.js` or `.cy.jsx` without TypeScript), and the configuration lives in `cypress.config` with `defineConfig`; from Cypress 10 there is no `cypress.json`.
- Cypress commands are enqueued, not awaited: a `cy` command is never awaited and its return value is never assigned; a yielded value is read in `.then()` or through an alias.
- No test waits a fixed time: `cy.wait` takes the alias of an intercepted request, never a number.
- Elements are selected by a `data-*` attribute dedicated to tests or by their visible text, never by styling classes, tag names or DOM position.
- Each test builds its own state in its body or in `beforeEach` and passes when run alone; no test relies on another having run first.
- `cy.visit` receives paths relative to `baseUrl` and reaches only the application under test; requests to third-party services are stubbed with `cy.intercept`.
