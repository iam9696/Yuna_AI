# Technology: Three.js

Constraints for work using Three.js:
- Call PerspectiveCamera.updateProjectionMatrix after changing its aspect, fov, near or far properties.
- Call dispose on Three.js geometries, materials and textures once they are no longer used; removing an Object3D does not release those resources.
- Set BufferAttribute.needsUpdate after changing an uploaded Three.js attribute array.
- Use Object3D local transforms for parent-relative coordinates and world conversion methods for world-space coordinates.
