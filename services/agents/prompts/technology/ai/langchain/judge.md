# Technology: LangChain review

Code built with LangChain is defective when:
- a chat model or embedding class of a provider with its own integration package is imported from `langchain.llms`, `langchain.chat_models` or `langchain_community`;
- a chain is not composed as Runnables, or is run with `run`, `predict` or by calling it as a function;
- an f-string prompt template holds a literal brace that is not doubled;
- a structured result is parsed out of free text instead of requested with `with_structured_output` or `withStructuredOutput`;
- tools reach the model by any way other than `bind_tools` or `bindTools`, or the calls are not read from `tool_calls`;
- a tool call's result goes back without a `ToolMessage` carrying its `tool_call_id`.
