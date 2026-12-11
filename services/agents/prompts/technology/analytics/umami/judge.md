# Technology: Umami review

Work tracked with Umami is defective when:
- the tracker script lacks `defer` or `data-website-id`, or its website ID is not the one the work received;
- an event is sent other than through `data-umami-event` attributes or `umami.track(name, data)`;
- an event name is longer than 50 characters;
- the code sends manual page views while automatic tracking is on;
- the script tag has no `data-domains`, or lists a domain the work did not receive.
