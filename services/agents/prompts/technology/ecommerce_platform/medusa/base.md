# Technology: Medusa

Constraints for code built on Medusa 2:
- An API route or subscriber that changes data runs a workflow created with `createWorkflow`, instead of calling module services to write.
- Every step created with `createStep` that writes data declares a compensation function that undoes its write.
- The function passed to `createWorkflow` only wires steps: values are computed with `transform()`, conditions with `when()`, and it holds no async code, no `await` and no direct operations on step results.
- Data models of different modules are related with module links declared with `defineLink`, and linked data is read with `query.graph`; a data model never references another module's model directly.
- Module services are resolved from the container, `req.scope.resolve` or `container.resolve` with the `Modules` key or the module's registration name, never instantiated by hand.
- Every request to the Store API carries a publishable API key in the `x-publishable-api-key` header.
