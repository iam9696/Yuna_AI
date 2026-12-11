# Technology: Umami

Constraints for pages tracked with Umami:
- A `<script>` tag with `defer` loads the tracker, and its `data-website-id` holds the website ID given to the work; no ID is made up.
- An event goes out through a `data-umami-event` attribute on its element, with its data in `data-umami-event-*` attributes, or through `umami.track(name, data)` in code.
- No event name is longer than 50 characters.
- While automatic tracking is on, the code adds no manual page view; `umami.track()` page views are used only when the script has `data-auto-track="false"`.
- `data-domains` on the script tag lists the domains given to the work; a page on any other host sends nothing.
