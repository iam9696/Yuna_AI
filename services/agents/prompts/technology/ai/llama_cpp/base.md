# Technology: llama.cpp

Constraints for work that runs models with llama.cpp:
- The model file loaded is in GGUF format; GGML files and unconverted checkpoints are converted first with the repository's conversion script.
- The programs are invoked as `llama-cli` and `llama-server`; the old `main` and `server` binaries no longer exist.
- Chat turns go to `llama-server`'s `/v1/chat/completions`, which applies the model's chat template; a prompt sent to `/completion` carries the template formatting itself.
- The context size is set with `-c` (`--ctx-size`) to a window that holds the longest prompt and output the work sends.
- `llama-server` answers requests with tools only when started with `--jinja`.
- A `llama-server` reachable beyond the loopback address is started with `--api-key`, and its clients send that key as a bearer token.
