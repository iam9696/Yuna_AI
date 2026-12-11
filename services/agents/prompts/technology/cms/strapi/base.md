# Technology: Strapi

Constraints for code that consumes or customizes Strapi 5:
- A REST response carries the fields of each entry directly inside `data`, with no `attributes` wrapper.
- An entry is addressed by its `documentId`, a string, in REST paths and in the Document Service API, never by its numeric `id`.
- Relations, media, components and dynamic zones the code reads are requested with `populate`; a REST response leaves them out by default.
- REST filters go in the `filters` parameter with Strapi operators such as `$eq`, `$in` or `$containsi`, and nested queries are built with `qs.stringify`.
- An API token travels as `Authorization: Bearer`; a full-access token, or a custom one with write permissions, is sent only from server code, never from a browser.
- Backend customizations read and write content with the Document Service API, `strapi.documents('api::name.name')`; the Entity Service API is deprecated.
