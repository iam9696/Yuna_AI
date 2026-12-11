# Technology: Ghost review

A Ghost theme, or code that reads or writes Ghost content, is defective when:
- published content is read with anything but the Content API and its Content API key;
- the Admin API is called from browser code, or without a JWT signed with the Admin API key's secret in `Authorization: Ghost <token>`;
- it reads authors or tags that its query does not request with `include`;
- it fetches everything and filters in code instead of narrowing the request with an NQL `filter`;
- the default layout lacks `{{ghost_head}}` inside `head` or `{{ghost_foot}}` before the closing `body` tag;
- a theme file is referenced by a hard-coded path instead of the `{{asset}}` helper.
