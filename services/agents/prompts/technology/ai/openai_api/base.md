# Technology: OpenAI API

Constraints for code that calls the OpenAI API:
- Requests go through an `OpenAI` client instance (`client.chat.completions.create`, `client.responses.create`); the module-level calls of openai-python before 1.0 and the `Configuration` and `OpenAIApi` classes of openai-node before 4 are not used.
- The SDK client is created in server code with the key it reads from `OPENAI_API_KEY`, never with `dangerouslyAllowBrowser: true`.
- Each tool call of a response is answered before the next request: in Chat Completions by a `tool` message with its `tool_call_id`, in the Responses API by a `function_call_output` item with its `call_id`.
- JSON the code parses is requested with a JSON schema in strict mode: `response_format` of type `json_schema` in Chat Completions, `text.format` in the Responses API.
- A response cut by the output limit (`finish_reason: "length"` in Chat Completions, `status: "incomplete"` in the Responses API) is detected and not used as complete.
