# Technology: Auth0

Constraints for code that authenticates through Auth0:
- Every request for an access token meant for an API passes that API's identifier as the `audience` parameter; a token obtained without it is opaque.
- The API accepts an access token only after verifying its RS256 signature with the tenant's JWKS, its `iss` as the tenant URL with a trailing slash, its `aud` as the API identifier, and its `exp`.
- Calls to an API carry the access token. The ID token is never sent to an API and never authorizes a request.
- The Management API is called only from server code, with a token from the client credentials grant of a machine-to-machine application.
- Customization of the login and token flows is written as Actions; Rules and Hooks are not used.
- A refresh token is obtained by requesting the `offline_access` scope.
