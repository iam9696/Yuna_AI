# Technology: Kubernetes

Constraints for writing Kubernetes manifests:
- Each manifest's `apiVersion` is one the target cluster still serves, like `apps/v1` for Deployments and `networking.k8s.io/v1` for Ingress; API versions Kubernetes has removed do not appear.
- A Deployment, StatefulSet or DaemonSet has a `spec.selector` equal to its pod template's labels, and that selector stays unchanged after the object is created.
- Each container states its CPU and memory requests and a memory limit.
- An image is named with a fixed version tag or a digest; `latest`, or no tag at all, is never used.
- Pods get confidential values only from Secret objects, by `secretKeyRef`, `envFrom` with `secretRef` or a secret volume; ConfigMaps and literal `env` values never hold them.
- Each container has `allowPrivilegeEscalation: false` and drops `ALL` capabilities; none is `privileged: true` or shares a host namespace.
