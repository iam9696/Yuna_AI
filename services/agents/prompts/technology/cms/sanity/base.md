# Technology: Sanity

Constraints for code that reads content from Sanity:
- Every client created with `createClient` sets `apiVersion` to a dated version string, `YYYY-MM-DD`.
- Values reach a GROQ query as parameters, `$name` in the query and the `params` object of `fetch`, never interpolated into the query string.
- A read with a token that feeds public pages sets `perspective` to `'published'`; draft documents, whose ids start with `drafts.`, are read only in preview.
- A reference field the code reads into is followed with `->` in the GROQ projection; unfollowed, it holds only `_ref`.
- Image URLs are built with `@sanity/image-url` from the image field, keeping its crop and hotspot, never assembled by hand from the asset id.
- A block content field is Portable Text, rendered with `@portabletext/react` or `@portabletext/to-html` and components for its custom types.
