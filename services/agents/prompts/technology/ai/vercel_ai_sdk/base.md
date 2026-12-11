# Technology: Vercel AI SDK

Constraints for code written against AI SDK 5:
- A tool is declared with `tool()` and its input schema in `inputSchema`; `parameters` no longer exists.
- A call that must answer after its tools run sets `stopWhen` with a bound such as `stepCountIs(n)`; the default stops after the first step, and `maxSteps` no longer exists.
- The output limit is set with `maxOutputTokens`; `maxTokens` no longer exists.
- A route that streams to `useChat` returns `result.toUIMessageStreamResponse()`.
- `useChat` and the other React hooks are imported from `@ai-sdk/react`; `ai/react` no longer exists.
- Errors of a `streamText` call are handled in its `onError` callback or from the error parts of the stream; a `try`/`catch` around the call does not catch them.
