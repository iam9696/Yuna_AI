# Technology: Ollama

Constraints for code that calls a model served by Ollama:
- Streaming is the default: a request to `/api/chat` or `/api/generate` either sets `stream: false` and reads one JSON object, or reads newline-delimited JSON chunks until the one with `done: true`.
- Model parameters such as `temperature`, `seed` and `num_ctx` go inside the `options` object, never at the top level of the request.
- A request whose prompt and history may exceed the server's default context sets `options.num_ctx` to a window that holds them; what does not fit is truncated without an error.
- Output the code parses as JSON is requested with `format` set to a JSON schema.
- Embeddings are requested from `/api/embed` with `input`, a string or a list of strings; `/api/embeddings` is superseded.
- The server listens only on the loopback address unless an authenticating proxy stands in front of it; the Ollama API has no authentication of its own.
