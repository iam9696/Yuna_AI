# Technology: daisyUI review

An interface styled with daisyUI 5 is defective when:
- daisyUI is registered in the plugins list of a `tailwind.config.js` instead of with `@plugin "daisyui";` in the CSS file that imports Tailwind CSS 4;
- content on a daisyUI color does not use that color's `-content` pair, such as text other than `text-primary-content` on `bg-primary`;
- a `data-theme` attribute names a theme the `themes` option of the daisyUI plugin does not enable;
- a modal is not a `<dialog>` element with the `modal` class, is not opened with `showModal()`, or is closed by anything other than a `<form method="dialog">` or `close()`.
