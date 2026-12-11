# Technology: Google Tag Manager

Constraints for pages that load a Google Tag Manager web container:
- The script of the container snippet sits as high in `<head>` as possible, and its `<noscript>` iframe sits immediately after the opening `<body>` tag.
- `window.dataLayer = window.dataLayer || [];` runs before the container snippet and before any code that pushes to `dataLayer`.
- `dataLayer` is never reassigned once the container has loaded; values are added only with `dataLayer.push`.
- Each push meant to fire a trigger carries an `event` key with the event name; a push without `event` only sets values.
- Every push that carries an `ecommerce` object is preceded by `dataLayer.push({ ecommerce: null })`, which clears the previous one.
