# Technology: Contentful

Constraints for code that reads or writes content in Contentful:
- Published content is read from the Content Delivery API with a delivery token; draft content only from the Content Preview API (`preview.contentful.com`) with a preview token.
- Content is written only through the Content Management API with the `contentful-management` client, from server code; the delivery client never writes.
- Linked entries and assets the code reads are fetched with an `include` depth that reaches them, at most 10; a link left unresolved arrives with only its `sys`.
- Each read names its locale with the `locale` parameter; with `locale: '*'`, every field comes keyed by locale code.
- A Rich Text field is a JSON document rendered with `@contentful/rich-text-react-renderer` or `@contentful/rich-text-html-renderer`, never inserted as HTML.
- A collection query sets `limit` to at most 1000 and reads the rest with `skip` until `total` is reached.
