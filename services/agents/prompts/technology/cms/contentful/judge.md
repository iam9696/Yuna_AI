# Technology: Contentful review

Code that reads or writes content in Contentful is defective when:
- it reads drafts from any API but the Content Preview API, or reads either API with the other one's token;
- it writes content through anything but the `contentful-management` client in server code;
- it follows links deeper than the `include` depth of its query, reading fields of a link that carries only `sys`;
- it reads localized content without naming the locale, or reads `locale: '*'` fields as plain values;
- it inserts a Rich Text field as HTML instead of rendering it with a Contentful rich text renderer;
- a collection query sets `limit` above 1000, or reads one page of a collection whose `total` is larger.
