# Technology: Ghost

Constraints for Ghost themes and for code that reads from or writes to Ghost:
- Reads of published content go through the Content API and its Content API key; no other Ghost key may be served to a browser.
- Admin API calls come from server code only, authenticated by a short-lived JWT signed with the Admin API key's secret and sent as `Authorization: Ghost <token>`.
- Every author or tag the code reads is asked for with `include`; a post fetched without it does not carry them.
- The request narrows posts itself, through `filter` in NQL syntax such as `tag:news+featured:true`; nothing fetches everything to filter it in code.
- The default layout of a theme prints `{{ghost_head}}` within `head` and `{{ghost_foot}}` just before `body` closes.
- The `{{asset}}` helper references every theme file; no path is hard-coded.
