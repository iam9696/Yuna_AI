# Technology: Google Cloud

Constraints for code and definitions that use Google Cloud:
- Every client library gets its credentials from Application Default Credentials, through the attached service account when running on Google Cloud; the code never creates, commits or loads a service account key file.
- The roles granted to a service account are predefined or custom ones covering only what it uses; it never holds the basic roles Owner, Editor or Viewer.
- Each Cloud Storage bucket has uniform bucket-level access and enforced public access prevention; a private object reaches readers by a signed URL.
- The server in a Cloud Run container binds to `0.0.0.0` on the port read from the `PORT` environment variable.
- Nothing a Cloud Run service needs to keep is written to its local file system, which lives in memory and disappears with the instance; durable data is sent to a managed store.
- Under request-based billing, a Cloud Run service completes the work of a request before it responds, and leaves no background work running afterwards.
