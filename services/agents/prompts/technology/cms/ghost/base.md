# Technology: Ghost

Constraints for Ghost themes and for code that reads or writes Ghost content:
- Published content is read through the Content API with a Content API key, the only Ghost key that may be served to a browser.
- The Admin API is called only from server code, with a short-lived JWT signed with the Admin API key's secret and sent as `Authorization: Ghost <token>`.
- Authors and tags the code reads are requested with the `include` parameter; without it a post comes without them.
- Posts are narrowed in the request with the `filter` parameter in NQL syntax, such as `tag:news+featured:true`, never by fetching everything and filtering in code.
- A theme's default layout outputs `{{ghost_head}}` inside `head` and `{{ghost_foot}}` before the closing `body` tag.
- Theme files are referenced with the `{{asset}}` helper, never with hard-coded paths.
