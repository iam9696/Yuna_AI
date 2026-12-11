# Technology: Strapi review

Code that consumes or customizes Strapi 5 is defective when:
- it reads entry fields through `attributes`;
- it addresses a single entry by its numeric `id` instead of its `documentId`;
- it reads relations, media, components or dynamic zones that its query does not request with `populate`;
- it filters without the `filters` parameter and Strapi operators, or builds a nested query string by hand instead of with `qs.stringify`;
- an API token is sent outside `Authorization: Bearer`, or a full-access token, or a custom one with write permissions, reaches a browser;
- a backend customization uses `strapi.entityService` instead of `strapi.documents`.
