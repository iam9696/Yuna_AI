# Technology: HTML

Constraints for markup written in HTML:
- The first thing in every document is `<!DOCTYPE html>`.
- `<meta charset="utf-8">` appears inside the first 1024 bytes of the document.
- The `lang` attribute of the `html` element holds the BCP 47 tag of the document's language, and any passage in a different language has a `lang` of its own.
- No `button` element omits `type`: the one that submits its form is `submit`, all others are `button`.
- Actions are `button` elements and destinations are links; a `div` or `span` with a click handler never replaces them.
- No `id` value appears twice in the same document.
