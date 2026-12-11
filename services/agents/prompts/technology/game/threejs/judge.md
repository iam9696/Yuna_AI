# Technology: Three.js review

The work is defective when:
- A changed PerspectiveCamera projection property is used without updateProjectionMatrix.
- Unused Three.js resources are only detached from the scene and never disposed.
- An uploaded BufferAttribute array changes without its needsUpdate flag being set.
- World-space coordinates are assigned as Object3D local coordinates without conversion.
