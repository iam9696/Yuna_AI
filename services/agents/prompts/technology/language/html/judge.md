# Technology: HTML review

HTML is defective when:
- a document does not start with `<!DOCTYPE html>`;
- a document lacks `<meta charset="utf-8">` within its first 1024 bytes;
- the `html` element has no `lang` attribute with a BCP 47 tag, or a passage in another language has no `lang` of its own;
- a `button` element has no `type` attribute;
- a `div` or `span` with a click handler stands in for a button or a link;
- an `id` value is repeated in a document.
