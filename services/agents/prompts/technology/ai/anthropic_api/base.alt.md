# Technology: Anthropic API

Constraints for code that sends requests to the Anthropic Messages API:
- No Messages API request goes out without `max_tokens`.
- The system prompt is passed as the top-level `system` parameter; `messages` holds `user` and `assistant` turns and nothing else.
- Without the SDK, each request carries the key in `x-api-key` and also sends `anthropic-version`.
- Every `tool_use` block in a response gets a `tool_result` block with the same `tool_use_id` in the `user` message that follows.
- A response's `content` is handled as a list of blocks picked by `type`; the code never takes the first block for text.
- Each response's `stop_reason` is checked, and one that ends on `max_tokens` counts as cut off, not as finished.
- The SDK client lives in server code and takes its key from `ANTHROPIC_API_KEY`; `dangerouslyAllowBrowser` is never set to `true`.
