# Technology: Cypress review

A Cypress spec is defective when:
- its name ends in neither `.cy.ts`, `.cy.tsx`, `.cy.js` nor `.cy.jsx`, or the configuration sits in `cypress.json` instead of `cypress.config` with `defineConfig`;
- it awaits a `cy` command, or assigns what a `cy` command returns and uses it as the yielded value;
- it calls `cy.wait` with a number;
- it selects an element by a styling class, a tag name or its position in the DOM, instead of a `data-*` attribute for tests or its visible text;
- a test fails when run alone, or depends on state that another test left;
- `cy.visit` opens an absolute URL of another origin, or a request to a third-party service runs without a `cy.intercept` stub.
