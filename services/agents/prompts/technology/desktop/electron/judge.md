# Technology: Electron review

Work using Electron is defective when:
- a BrowserWindow is constructed before Electron app readiness.
- Electron context isolation is disabled between preload execution and renderer content.
- a preload bridge forwards IpcRendererEvent to a renderer callback.
- ipcRenderer.invoke receives a function, DOM object, or another unsupported structured-clone payload.
