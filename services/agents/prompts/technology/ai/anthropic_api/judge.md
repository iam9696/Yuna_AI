# Technology: Anthropic API review

Code that calls the Anthropic Messages API is defective when:
- a Messages API request lacks `max_tokens`;
- the system prompt travels as a `system` role inside `messages`, or `messages` holds a role other than `user` and `assistant`;
- a request made without the SDK lacks the `x-api-key` header or the `anthropic-version` header;
- a `tool_use` block is not answered in the next `user` message by a `tool_result` block with its `tool_use_id`;
- it reads `content[0]` as text without selecting blocks by `type`;
- it ignores `stop_reason`, or uses a response stopped by `max_tokens` as complete;
- the SDK client is created in code served to a browser, or with `dangerouslyAllowBrowser: true`.
