# Technology: Sanity review

Code that reads content from Sanity is defective when:
- a client is created without `apiVersion`, or with one that is not a `YYYY-MM-DD` date;
- a value is interpolated or concatenated into a GROQ query instead of passed as a `$` parameter;
- an authenticated read behind public pages does not set `perspective: 'published'`, or shows documents whose ids start with `drafts.` outside preview;
- it reads fields of a reference that the projection does not follow with `->`;
- an image URL is assembled by hand instead of built with `@sanity/image-url`;
- block content is rendered without a Portable Text renderer, or a custom type in it has no component.
