# Technology: Electron

Constraints for work using Electron:
- Wait for app readiness before constructing an Electron BrowserWindow.
- Preserve context isolation separating Electron preload execution from renderer content.
- Forward IPC callback payloads through the preload bridge without forwarding IpcRendererEvent to the renderer callback.
- Keep ipcRenderer.invoke payloads compatible with structured cloning rather than passing functions or DOM objects.
