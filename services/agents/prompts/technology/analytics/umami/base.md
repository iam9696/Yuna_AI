# Technology: Umami

Constraints for pages measured with Umami:
- The tracker loads from a `<script>` tag with `defer` and `data-website-id` set to the website ID the work receives; no ID is invented.
- Events are sent either with a `data-umami-event` attribute on the element, its data in `data-umami-event-*` attributes, or with `umami.track(name, data)` from code.
- Event names are at most 50 characters long.
- With automatic tracking on, the code sends no manual page view; manual page views through `umami.track()` go only with `data-auto-track="false"` on the script.
- The script tag carries `data-domains` listing the domains the work receives; pages served from any other host send nothing.
