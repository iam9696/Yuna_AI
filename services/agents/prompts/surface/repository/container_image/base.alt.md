# Surface: Container Image

The image definition that produces the runnable package of the application along with its runtime.

Responsibilities:
- The base image is fixed by a version tag plus a digest, and never by a tag that floats.
- Compilers and other build tools live in a build stage; the final image holds only what is needed to run.
- The process does not run as root.

Boundary:
- Secrets are never copied into the image or given as build arguments; the container receives them at run time.
- The build context excludes what the image has no use for: version-control data, local environment files and dependencies installed on the host.
