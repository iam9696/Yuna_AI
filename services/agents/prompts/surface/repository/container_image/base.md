# Surface: Container Image

The image definition that builds the runnable package of the application together with its runtime.

Responsibilities:
- The base image is pinned by version tag and digest, never by a floating tag.
- Build tools stay in a build stage; the final image carries only what runs.
- The process runs as a non-root user.

Boundary:
- No secret is copied into the image or passed as a build argument; secrets reach the container when it runs.
- The build context leaves out what the image does not need: version-control data, local environment files and dependencies installed on the host.
