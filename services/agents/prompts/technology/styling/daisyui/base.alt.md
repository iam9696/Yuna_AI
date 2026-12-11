# Technology: daisyUI

Constraints for interfaces that use daisyUI 5:
- With Tailwind CSS 4, the CSS file that imports Tailwind registers daisyUI through `@plugin "daisyui";`; no `tailwind.config.js` plugins list loads it.
- Whatever sits on a daisyUI color takes the `-content` color paired with it: `text-primary-content` on `bg-primary`, `text-base-content` on `bg-base-100`.
- The `themes` option of the daisyUI plugin enables each theme that a `data-theme` attribute names.
- Each modal is built on a `<dialog>` element carrying the `modal` class; `showModal()` opens it, and a `<form method="dialog">` or `close()` closes it.
