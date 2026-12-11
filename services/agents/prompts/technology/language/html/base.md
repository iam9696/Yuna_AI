# Technology: HTML

Constraints for HTML documents and markup:
- Each document starts with `<!DOCTYPE html>`.
- The document declares `<meta charset="utf-8">` within its first 1024 bytes.
- The `html` element carries a `lang` attribute with the BCP 47 tag of the document's language, and a passage in another language carries its own `lang`.
- Every `button` element declares its `type`: `submit` for the one that submits its form, `button` for every other.
- An action is a `button` element and a destination is a link; no `div` or `span` with a click handler stands in for either.
- Every `id` value is unique in its document.
