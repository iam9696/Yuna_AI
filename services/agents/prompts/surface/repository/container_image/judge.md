# Surface: Container Image review

A container image is defective when:
- its base image is named by a floating tag, or without a version tag and a digest;
- the final image carries build tools or anything else that is not needed to run;
- its process runs as root;
- a secret is copied into the image, passed as a build argument or set in its environment at build time;
- its build context takes in version-control data, local environment files or dependencies installed on the host.
