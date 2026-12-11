# Technology: WebAssembly review

Code that loads and calls WebAssembly modules is defective when:
- the main thread compiles or instantiates a module with the synchronous `WebAssembly.Module` or `WebAssembly.Instance` constructors;
- a `.wasm` file fetched for streaming compilation is served with a `Content-Type` other than `application/wasm`;
- the import object lacks an import the module declares, names it under another module or field, or gives it another kind;
- a string, array or object is passed straight to or returned straight from a function across the boundary, or an `i64` is handled as a `Number` instead of a `BigInt`;
- a typed-array view over `memory.buffer` taken before a call that can grow the memory is used after that call;
- shared memory is used in a document served without `Cross-Origin-Opener-Policy: same-origin` and a `Cross-Origin-Embedder-Policy` of `require-corp` or `credentialless`.
