# Technology: Three.js

Constraints for work using Three.js:
- Refresh a Three.js PerspectiveCamera projection with updateProjectionMatrix after a change to aspect, fov, near or far.
- Release unused Three.js geometry, material and texture resources through dispose, independently of Object3D removal.
- Mark a Three.js BufferAttribute with needsUpdate after editing its already-uploaded array.
- Keep Three.js Object3D position values parent-relative and convert world coordinates through the world transformation API.
