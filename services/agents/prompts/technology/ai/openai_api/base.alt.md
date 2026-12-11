# Technology: OpenAI API

Constraints for code that sends requests to the OpenAI API:
- Every request is made from an `OpenAI` client instance (`client.chat.completions.create`, `client.responses.create`); nothing uses the module-level calls of openai-python before 1.0 or the `Configuration` and `OpenAIApi` classes of openai-node before 4.
- The SDK client lives in server code and takes its key from `OPENAI_API_KEY`; `dangerouslyAllowBrowser` is never set to `true`.
- No request follows a response with tool calls until each one has its answer: a `tool` message with the `tool_call_id` in Chat Completions, a `function_call_output` item with the `call_id` in the Responses API.
- Output the code parses as JSON is constrained by a strict JSON schema: `response_format` with type `json_schema` in Chat Completions, `text.format` in the Responses API.
- A response that hit the output limit (`finish_reason: "length"` in Chat Completions, `status: "incomplete"` in the Responses API) is recognised and never taken as finished.
