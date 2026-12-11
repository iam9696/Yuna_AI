# Technology: Sanity

Constraints for code that fetches content from Sanity:
- `createClient` always receives `apiVersion` as a date string in `YYYY-MM-DD` form.
- GROQ queries take their values as parameters, written `$name` and passed in the `params` object of `fetch`; nothing is interpolated into the query text.
- Authenticated reads behind public pages use `perspective: 'published'`; drafts, the documents whose ids begin with `drafts.`, are read in preview only.
- Each reference the code reads through is dereferenced with `->` in the projection; a reference left as is carries only `_ref`.
- `@sanity/image-url` builds every image URL from the image field, crop and hotspot included; no URL is put together by hand from the asset id.
- Block content is Portable Text and is rendered by `@portabletext/react` or `@portabletext/to-html`, with components for its custom types.
