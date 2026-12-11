# Technology: Google Tag Manager review

A page that loads a Google Tag Manager web container is defective when:
- the container's script is placed low in `<head>` or in `<body>`, or its `<noscript>` iframe is not right after the opening `<body>` tag;
- `dataLayer` is pushed to, or the container snippet runs, before `window.dataLayer = window.dataLayer || [];`;
- `dataLayer` is reassigned after the container has loaded;
- a push meant to fire a trigger has no `event` key;
- a push with an `ecommerce` object is not preceded by `dataLayer.push({ ecommerce: null })`.
