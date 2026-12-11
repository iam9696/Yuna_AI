# Technology: Anthropic API

Constraints for code that calls the Anthropic Messages API:
- Every Messages API request sets `max_tokens`.
- The system prompt goes in the top-level `system` parameter; the `messages` array carries only `user` and `assistant` turns.
- A request made without the SDK sends the key in the `x-api-key` header, together with the `anthropic-version` header.
- Each `tool_use` block of a response is answered in the next `user` message by a `tool_result` block with the same `tool_use_id`.
- The `content` of a response is a list of blocks read by their `type`; the first block is never assumed to be text.
- The `stop_reason` of each response is read: a response stopped by `max_tokens` is truncated, not complete.
- The SDK client is created in server code with the key it reads from `ANTHROPIC_API_KEY`, never with `dangerouslyAllowBrowser: true`.
