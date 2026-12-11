# Technology: Vercel AI SDK

Constraints for code that targets AI SDK 5:
- Tools are defined with `tool()`, their input schema under `inputSchema`; there is no `parameters` key any more.
- When a call has to reply after its tools have run, it sets `stopWhen` to a bound such as `stepCountIs(n)`; by default generation ends after step one, and there is no `maxSteps`.
- `maxOutputTokens` sets the output limit; there is no `maxTokens`.
- The route that feeds `useChat` responds with `result.toUIMessageStreamResponse()`.
- `useChat` and the other React hooks come from `@ai-sdk/react`; there is no `ai/react` module.
- A `streamText` call's errors are taken from its `onError` callback or the stream's error parts; wrapping the call in `try`/`catch` does not reach them.
