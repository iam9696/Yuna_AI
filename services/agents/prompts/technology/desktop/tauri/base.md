# Technology: Tauri

Constraints for work using Tauri:
- Register Rust functions exposed with #[tauri::command] in the application's invoke handler.
- In Tauri 2, give each window or webview the capability permissions required for the plugin commands it invokes.
- Call the unlisten function returned by Tauri listen() when the owning frontend instance is disposed.
- Match JavaScript invoke argument keys to Tauri's command argument naming convention, including any rename_all override.
