# Technology: Medusa review

Code built on Medusa 2 is defective when:
- an API route or subscriber writes data by calling module services instead of running a workflow;
- a step that writes data has no compensation function;
- a `createWorkflow` function holds async code, `await`, or operations on step results outside `transform()` and `when()`;
- a data model references another module's model directly instead of through a module link;
- a module service is instantiated by hand instead of resolved from the container;
- a Store API request lacks the `x-publishable-api-key` header.
