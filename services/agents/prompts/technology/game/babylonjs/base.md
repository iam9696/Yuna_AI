# Technology: Babylon.js

Constraints for work using Babylon.js:
- Render continuously updated Babylon.js scenes through the engine's runRenderLoop callback.
- Call engine.resize() when the Babylon.js rendering canvas changes display size.
- Assign the camera used for rendering a Babylon.js scene through activeCamera or activeCameras before rendering it.
- Remove a Babylon.js Observable subscription with the Observer returned by add when its subscriber is disposed.
