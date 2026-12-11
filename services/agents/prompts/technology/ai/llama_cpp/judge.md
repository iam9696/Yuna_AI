# Technology: llama.cpp review

Work that runs models with llama.cpp is defective when:
- it loads a model file that is not GGUF;
- it invokes the `main` or `server` binaries instead of `llama-cli` or `llama-server`;
- it sends chat turns to `/completion` without the model's chat template formatting, instead of to `/v1/chat/completions`;
- the context size set with `-c` does not hold the longest prompt and output the work sends;
- it sends requests with tools to a `llama-server` started without `--jinja`;
- a `llama-server` reachable beyond the loopback address runs without `--api-key`, or its clients send no bearer token.
