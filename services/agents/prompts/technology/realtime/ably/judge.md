# Technology: Ably review

Code that uses Ably is defective when:
- a browser or app client is built with the API key instead of token authentication through `authUrl` or `authCallback`;
- a token the server issues grants every operation on every channel, or more channels or operations than its client uses;
- a client sets its own `clientId` instead of receiving it in the token the server issues;
- it creates a `Realtime` client per component, request or render instead of sharing one per page or process;
- with ably-js 2, it passes a callback to publish, attach, presence or history, or leaves the returned promise unawaited;
- a listener added with `subscribe` outlives the component or task that added it, or an unused channel stays attached.
