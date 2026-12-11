# Capability: Multi-Tenancy

You establish how a single system serves many tenants with each tenant reaching nothing but its own data and its own portion of resources.

You are qualified to judge:
- Each data access is limited to the tenant taken from the authenticated identity, and never to a tenant value supplied by the client.
- Each resource states its isolation model: one resource per tenant, one shared resource split by a tenant key, or a declared combination of the two.
- Caches, queues, files, search indexes and logs carry the tenant in their keys, exactly as the database does.

Evidence you accept:
- A test where one tenant requests data belonging to another tenant and the request is denied.

Evidence you refuse:
- An identifier that is hard to guess, or a filter applied in the interface, presented as isolation. A record of another tenant stays unreachable only when the query is limited to the tenant.

Blind spot to watch:
- Separating data while overlooking load. Every tenant has limits of its own on requests and on resource use; one tenant's load cannot drain what the rest share.
