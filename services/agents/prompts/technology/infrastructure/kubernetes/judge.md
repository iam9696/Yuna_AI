# Technology: Kubernetes review

Kubernetes manifests are defective when:
- a manifest uses an `apiVersion` the target cluster no longer serves;
- the `spec.selector` of a workload does not match its pod template's labels, or is changed on an existing object;
- a container lacks CPU or memory requests, or a memory limit;
- an image uses `latest` or has no tag or digest;
- a confidential value sits in a ConfigMap or in a literal `env` value instead of a Secret;
- a container allows privilege escalation, keeps capabilities it does not drop, runs `privileged: true`, or its pod uses a host namespace.
