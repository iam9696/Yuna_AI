# Technology: Tauri

Constraints for work using Tauri:
- Include each frontend-callable #[tauri::command] function in Tauri's invoke handler registration.
- For Tauri 2 plugin calls, associate the invoking window or webview with a capability granting the required permissions.
- Release a Tauri listen() subscription with its returned unlisten function when its frontend owner is disposed.
- Name invoke payload keys according to the Rust command's Tauri argument mapping and its rename_all override.
