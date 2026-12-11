# Technology: Ollama review

Code that calls a model served by Ollama is defective when:
- a request to `/api/chat` or `/api/generate` neither sets `stream: false` nor reads the response as newline-delimited JSON chunks;
- `temperature`, `seed`, `num_ctx` or another model parameter sits at the top level of the request instead of in `options`;
- a prompt and history that may exceed the default context are sent without `options.num_ctx` large enough to hold them;
- output parsed as JSON is not requested with `format` set to a JSON schema;
- embeddings are requested from `/api/embeddings` instead of `/api/embed`;
- the server listens beyond the loopback address with no authenticating proxy in front of it.
