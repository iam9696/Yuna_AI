# Technology: Electron

Constraints for work using Electron:
- Create Electron BrowserWindow instances only after app.whenReady() resolves or the ready event fires.
- Keep Electron context isolation enabled between the preload environment and renderer content.
- Strip the IpcRendererEvent argument before invoking a renderer callback exposed through an Electron preload bridge.
- Send only structured-clone-compatible payloads through Electron ipcRenderer.invoke, excluding functions and DOM objects.
