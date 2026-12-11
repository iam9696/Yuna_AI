# Technology: LangChain

Constraints for code built with LangChain:
- A chat model or embedding class is imported from its provider's integration package (`langchain_openai`, `@langchain/openai`, `langchain_anthropic`, `@langchain/anthropic` and the like), not from `langchain.llms`, `langchain.chat_models` or `langchain_community` when the provider has its own package.
- Prompts, models and parsers are composed as Runnables, with `|` in Python or `.pipe()` in JavaScript, and run with `invoke`, `stream` or `batch` and their async forms; `run`, `predict` and calling a chain as a function are not used.
- In a prompt template with the default f-string format, a literal brace is written doubled, `{{` or `}}`; a single brace opens an input variable.
- A structured result is requested with `with_structured_output` in Python or `withStructuredOutput` in JavaScript, given a schema, never parsed out of free text.
- Tools are attached with `bind_tools` in Python or `bindTools` in JavaScript, and the calls are read from the `tool_calls` of the returned message.
- The result of each tool call goes back to the model as a `ToolMessage` carrying the `tool_call_id` of that call.
