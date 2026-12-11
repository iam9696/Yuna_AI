# Technology: Contentful

Constraints for code that reads content from or writes content to Contentful:
- The Content Delivery API, with a delivery token, serves published content; drafts come only from the Content Preview API (`preview.contentful.com`), with a preview token.
- Writes go through the Content Management API alone, using the `contentful-management` client in server code; the delivery client writes nothing.
- The `include` depth of a query, 10 at most, reaches every linked entry and asset the code follows; an unresolved link carries nothing but its `sys`.
- Every read states its locale in the `locale` parameter; `locale: '*'` returns each field keyed by locale code.
- Rich Text fields are JSON documents passed to `@contentful/rich-text-react-renderer` or `@contentful/rich-text-html-renderer`; they are never inserted as HTML.
- Collection queries keep `limit` at 1000 or below and page through with `skip` up to `total`.
