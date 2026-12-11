# Technology: React Email

Constraints for mail templates written with React Email:
- Templates are built from React Email components (`Html`, `Head`, `Body`, `Container`, `Section`, `Row`, `Column`, `Heading`, `Text`, `Link`, `Button`, `Img`, `Hr`); bare `div`, `p` and `a` elements do not stand in for them.
- Layout in columns uses `Section`, `Row` and `Column`; no style sets `display: flex` or `display: grid`.
- The HTML of a message is obtained by awaiting `render(<Template {...props} />)`; its promise is never passed on as the HTML.
- Every `Img` has an absolute `https` `src` and explicit `width` and `height`.
- The preview text of a message is set with the `Preview` component, placed inside `Html` before `Body`.
