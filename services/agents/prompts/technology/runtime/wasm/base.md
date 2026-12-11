# Technology: WebAssembly

Constraints for code that loads and calls WebAssembly modules:
- Modules are compiled and instantiated with the asynchronous API (`WebAssembly.instantiateStreaming` or `WebAssembly.compileStreaming` on a fetch response, `WebAssembly.instantiate` on bytes); the synchronous `WebAssembly.Module` and `WebAssembly.Instance` constructors are not used on the main thread.
- A `.wasm` file fetched for streaming compilation is served with `Content-Type: application/wasm`.
- The import object supplies every import the module declares, under the same module and field names and with the matching kind.
- Functions across the boundary exchange numbers, with `i64` as `BigInt`, and references; strings, arrays and objects pass through linear memory or through the bindings the toolchain generates.
- A typed-array view over `memory.buffer` is re-created after any call that can grow the memory; a view taken before the growth is not reused.
- Shared memory is used only in a cross-origin isolated context: the document is served with `Cross-Origin-Opener-Policy: same-origin` and `Cross-Origin-Embedder-Policy: require-corp` or `credentialless`.
