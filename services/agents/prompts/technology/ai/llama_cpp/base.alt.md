# Technology: llama.cpp

Constraints for work that serves or runs models through llama.cpp:
- Only GGUF model files are loaded; a GGML file or a raw checkpoint goes through the repository's conversion script before use.
- The programs are called `llama-cli` and `llama-server`; nothing invokes the removed `main` or `server` binaries.
- Chat goes to `/v1/chat/completions` on `llama-server`, where the model's chat template is applied; a prompt for `/completion` already contains the template formatting.
- `-c` (`--ctx-size`) sets a context large enough for the longest prompt plus output the work sends.
- Requests with tools are served only by a `llama-server` started with `--jinja`.
- Any `llama-server` reachable from outside the loopback address runs with `--api-key`, and every client sends that key as a bearer token.
