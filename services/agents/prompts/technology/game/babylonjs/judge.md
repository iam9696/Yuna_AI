# Technology: Babylon.js review

The work is defective when:
- The runRenderLoop callback never renders the intended scene.
- A change to the canvas display size leaves the engine dimensions stale.
- A rendered Babylon.js scene has no rendering camera assigned through activeCamera or activeCameras.
- A disposed subscriber retains its Babylon.js Observable subscription.
