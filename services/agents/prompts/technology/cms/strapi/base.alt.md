# Technology: Strapi

Constraints for code that calls or extends Strapi 5:
- Entry fields sit straight inside `data` in a REST response; there is no `attributes` level.
- Single entries are identified by `documentId`, a string, both in REST paths and in the Document Service API; the numeric `id` is not the identifier.
- Every relation, medium, component or dynamic zone the code reads is asked for with `populate`; by default REST omits them.
- Filtering uses the `filters` parameter and Strapi operators like `$eq`, `$in` or `$containsi`, with nested query strings produced by `qs.stringify`.
- API tokens go in `Authorization: Bearer`; a full-access token, or any custom token that can write, leaves only from server code and is never delivered to a browser.
- In backend customizations, content goes through the Document Service API, `strapi.documents('api::name.name')`; the deprecated Entity Service API is not used.
