# Technology: Babylon.js

Constraints for work using Babylon.js:
- Call scene.render() inside the callback registered with engine.runRenderLoop().
- Update the Babylon.js engine with resize() after a change to the canvas display size.
- Set the Babylon.js scene's rendering camera through activeCamera or activeCameras before its first render.
- On subscriber disposal, pass the Observer obtained from Observable.add to Observable.remove.
