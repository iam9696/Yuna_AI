# Technology: Vercel AI SDK review

Code written against AI SDK 5 is defective when:
- a tool declares its input with `parameters` instead of `inputSchema`;
- a call that must answer after its tools run has no `stopWhen` bound, or uses `maxSteps`;
- the output limit is set with `maxTokens` instead of `maxOutputTokens`;
- a route that streams to `useChat` returns anything other than `result.toUIMessageStreamResponse()`;
- a React hook of the SDK is imported from `ai/react`;
- the errors of a `streamText` call are handled only by a `try`/`catch` around it, with no `onError` and no reading of the stream's error parts.
