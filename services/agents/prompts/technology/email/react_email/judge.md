# Technology: React Email review

A mail template written with React Email is defective when:
- bare `div`, `p` or `a` elements stand in for React Email components;
- a style sets `display: flex` or `display: grid` instead of laying columns out with `Section`, `Row` and `Column`;
- the result of `render` is used as the HTML without being awaited;
- an `Img` has a relative or non-`https` `src`, or lacks `width` or `height`;
- the preview text is not set with a `Preview` component inside `Html` before `Body`.
