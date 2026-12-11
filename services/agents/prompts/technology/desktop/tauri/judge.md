# Technology: Tauri review

Work using Tauri is defective when:
- a frontend invokes a Rust command that is annotated but absent from the invoke handler.
- a Tauri 2 window or webview invokes a plugin command without its required capability permissions.
- a disposed frontend instance leaves its Tauri listen() subscription active.
- JavaScript invoke argument keys do not match the command's effective Tauri argument naming convention.
