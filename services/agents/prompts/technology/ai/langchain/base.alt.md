# Technology: LangChain

Constraints for code written with LangChain:
- Chat model and embedding classes come from the provider's own integration package (`langchain_openai`, `@langchain/openai`, `langchain_anthropic`, `@langchain/anthropic` and so on); `langchain.llms`, `langchain.chat_models` and `langchain_community` are not the import source for a provider that has its own package.
- Chains are Runnables joined with `|` in Python or `.pipe()` in JavaScript and executed through `invoke`, `stream`, `batch` or their async forms; nothing calls `run`, `predict` or the chain itself as a function.
- With the default f-string template format, a brace meant as text is doubled, `{{` or `}}`; one brace on its own starts an input variable.
- Structured output comes from `with_structured_output` in Python or `withStructuredOutput` in JavaScript with a schema, not from parsing free text.
- `bind_tools` in Python or `bindTools` in JavaScript attaches the tools, and the calls are taken from the returned message's `tool_calls`.
- Every tool call's result returns to the model in a `ToolMessage` with that call's `tool_call_id`.
