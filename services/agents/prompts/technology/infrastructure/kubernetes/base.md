# Technology: Kubernetes

Constraints for Kubernetes manifests:
- Every manifest uses an `apiVersion` the target cluster still serves, such as `apps/v1` for Deployments and `networking.k8s.io/v1` for Ingress; no API version removed by Kubernetes is used.
- The `spec.selector` of a Deployment, StatefulSet or DaemonSet matches the labels of its pod template, and is not changed once the object exists.
- Every container declares CPU and memory requests, and a memory limit.
- Container images are referenced by a fixed version tag or by digest; no image uses `latest` or omits its tag.
- Confidential values reach pods from Secret objects, through `secretKeyRef`, `envFrom` with `secretRef` or a secret volume; they are never placed in a ConfigMap or in a literal `env` value.
- Every container sets `allowPrivilegeEscalation: false`, drops `ALL` capabilities, and runs with no `privileged: true` and no host namespaces.
