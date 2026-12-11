# Technology: React Email

Constraints for mail templates built with React Email:
- A template is made of React Email components (`Html`, `Head`, `Body`, `Container`, `Section`, `Row`, `Column`, `Heading`, `Text`, `Link`, `Button`, `Img`, `Hr`), never of bare `div`, `p` or `a` elements in their place.
- Columns are laid out with `Section`, `Row` and `Column`, and no style uses `display: flex` or `display: grid`.
- A message's HTML comes from `await render(<Template {...props} />)`; the pending promise is never handed over as the HTML.
- Each `Img` carries an absolute `https` `src` along with explicit `width` and `height`.
- Preview text is given by a `Preview` component inside `Html`, ahead of `Body`.
