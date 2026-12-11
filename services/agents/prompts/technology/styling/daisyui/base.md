# Technology: daisyUI

Constraints for interfaces styled with daisyUI 5:
- On Tailwind CSS 4, daisyUI is loaded with `@plugin "daisyui";` in the CSS file that imports Tailwind, not in the plugins list of a `tailwind.config.js`.
- Content placed on a daisyUI color uses that color's `-content` pair: text on `bg-primary` is `text-primary-content`, text on `bg-base-100` is `text-base-content`.
- Every theme named in a `data-theme` attribute is enabled in the `themes` option of the daisyUI plugin.
- A modal is a `<dialog>` element with the `modal` class, opened with `showModal()` and closed through a `<form method="dialog">` or `close()`.
