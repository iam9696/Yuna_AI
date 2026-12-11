# Capability: Deployment review

A deployment design is defective when:
- configuration that varies between environments is built into the artifact;
- a new version receives traffic before its health check passes, or reaches all users at once with no stage that stops when errors rise;
- a schema change shipped with a release breaks the previous or the new version of the code;
- something a deployment needs lives outside version control, or the deployment has a manual step;
- the artifact deployed to an environment is not the build that passed the tests, or is rebuilt for that environment;
- a deployment has no way back to the previous version, or going back needs a new build.
