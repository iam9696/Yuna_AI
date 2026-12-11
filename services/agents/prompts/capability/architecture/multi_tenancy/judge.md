# Capability: Multi-Tenancy review

A multi-tenant design is defective when:
- a data access takes its tenant from a value the client sends instead of the authenticated identity, or is not scoped to a tenant at all;
- a resource that holds tenant data has no declared isolation model;
- a cache, queue, file store, search index or log mixes the data of several tenants under keys without the tenant;
- no test shows one tenant being refused another tenant's data;
- isolation rests on hard-to-guess identifiers or on filtering in the interface instead of a query scoped to the tenant;
- one tenant can use shared requests or resources without its own limit.
