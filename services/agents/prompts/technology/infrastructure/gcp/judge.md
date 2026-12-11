# Technology: Google Cloud review

Code and definitions that use Google Cloud are defective when:
- a service account key file is created, committed or loaded, instead of Application Default Credentials;
- a service account is granted Owner, Editor or Viewer, or roles beyond what it uses;
- a bucket lacks uniform bucket-level access or enforced public access prevention, grants access to `allUsers` or `allAuthenticatedUsers`, or private objects are shared other than by signed URLs;
- a Cloud Run container ignores the `PORT` environment variable or does not listen on `0.0.0.0`;
- a Cloud Run service keeps data it needs later on its local file system;
- under request-based billing, a Cloud Run service leaves work running in the background after the response.
