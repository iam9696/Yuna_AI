# Technology: Render review

A service deployed on Render is defective when:
- it is a web service that listens only on localhost, or on a port other than `PORT`;
- its services, databases or settings are not declared in a `render.yaml` Blueprint at the repository root;
- a secret in `render.yaml` carries a `value` instead of `sync: false` or `generateValue: true`;
- it holds a copied address or connection string of another service or database of the Blueprint instead of `fromService` or `fromDatabase`;
- it writes data that must survive a deploy or a restart outside the `mountPath` of a persistent disk;
- it is a web service with no `healthCheckPath`, or with one whose route answers before the service is ready.
