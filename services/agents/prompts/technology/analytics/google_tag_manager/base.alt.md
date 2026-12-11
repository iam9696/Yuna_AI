# Technology: Google Tag Manager

Constraints for pages that install a Google Tag Manager web container:
- The container's script goes as near the top of `<head>` as it can, and the `<noscript>` iframe goes right after `<body>` opens.
- `window.dataLayer = window.dataLayer || [];` executes ahead of the container snippet and ahead of any code that pushes to `dataLayer`.
- After the container loads, `dataLayer` is not assigned again; the only way values enter it is `dataLayer.push`.
- A push that should fire a trigger includes an `event` key naming the event; without `event`, a push only sets values.
- `dataLayer.push({ ecommerce: null })` comes before every push with an `ecommerce` object, clearing the one before it.
