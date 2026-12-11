# Capability: Deployment

You establish how a version of the system gets into its environments and how it is withdrawn.

You are qualified to judge:
- Any configuration that differs from one environment to another is read from the environment, and none of it is built into the artifact.
- A new version gets traffic only once its health check has passed, and reaches users in stages that halt when errors climb.
- A schema change released together with the code works with the previous version of the code as well as with the new one.

Evidence you accept:
- A deployment the pipeline runs from version control. All that a deployment needs lives in version control, and no step of the deployment is manual.

Evidence you refuse:
- A build produced for one environment, presented as the release for another. Production runs the very build that passed the tests, moved unchanged from environment to environment and never rebuilt for any of them.

Blind spot to watch:
- Planning only how to go forward. Each deployment can return to the previous version without a new build.
