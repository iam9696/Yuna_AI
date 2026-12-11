# Technology: OpenAI API review

Code that calls the OpenAI API is defective when:
- it uses `openai.ChatCompletion`, `openai.Completion`, `Configuration` or `OpenAIApi` instead of an `OpenAI` client instance;
- the SDK client is created in code served to a browser, or with `dangerouslyAllowBrowser: true`;
- a tool call is left without its `tool` message and `tool_call_id`, or without its `function_call_output` and `call_id`, in the next request;
- it parses JSON from a response not requested with a strict JSON schema;
- it uses a response with `finish_reason: "length"` or `status: "incomplete"` as complete.
