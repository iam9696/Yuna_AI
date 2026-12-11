# Technology: Google Cloud

Constraints for code and definitions that run on or call Google Cloud:
- Client libraries authenticate through Application Default Credentials, with the attached service account where the code runs on Google Cloud; no service account key file is created, committed or loaded by the code.
- A service account receives predefined or custom roles limited to what it uses; the basic roles Owner, Editor and Viewer are not granted to it.
- Cloud Storage buckets use uniform bucket-level access with public access prevention enforced; private objects are shared through signed URLs.
- A Cloud Run container listens on `0.0.0.0` at the port the `PORT` environment variable gives.
- A Cloud Run service writes nothing it must keep to its local file system, which is in memory and lost when the instance stops; durable data goes to a managed store.
- With request-based billing, a Cloud Run service finishes its work for a request before sending the response; nothing runs in the background after it.
