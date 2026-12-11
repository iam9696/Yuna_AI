# Technology: Medusa

Constraints for code written on Medusa 2:
- Writes started from an API route or a subscriber are done by a workflow built with `createWorkflow`; module services are not called to write directly.
- Each `createStep` step that writes data comes with a compensation function that reverses that write.
- A `createWorkflow` function does nothing but connect steps: `transform()` computes values, `when()` expresses conditions, and there is no async code, no `await` and no direct work on step results.
- Models from different modules are joined only by module links made with `defineLink`, and `query.graph` reads the linked data; no data model points at another module's model.
- Module services come from the container through `req.scope.resolve` or `container.resolve`, keyed by `Modules` or the module's registration name; none is constructed by hand.
- The `x-publishable-api-key` header with a publishable API key goes on every Store API request.
