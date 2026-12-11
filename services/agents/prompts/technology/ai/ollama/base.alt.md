# Technology: Ollama

Constraints for code that talks to a model served by Ollama:
- Responses stream by default: each request to `/api/chat` or `/api/generate` sets `stream: false` and parses a single JSON object, or parses newline-delimited JSON chunks up to the one with `done: true`.
- `temperature`, `seed`, `num_ctx` and the other model parameters are placed in the `options` object, not at the request's top level.
- When the prompt and history can outgrow the server's default context, the request sets `options.num_ctx` large enough to hold them; the excess is dropped silently.
- JSON output the code parses is asked for by setting `format` to a JSON schema.
- Embeddings come from `/api/embed`, given `input` as a string or a list of strings; `/api/embeddings` has been replaced.
- The server binds to the loopback address only, unless a proxy that authenticates sits in front of it; Ollama's API authenticates nobody.
