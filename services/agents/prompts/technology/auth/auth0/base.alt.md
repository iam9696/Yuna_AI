# Technology: Auth0

Constraints for code that signs users in with Auth0:
- A request that asks for an access token to an API sends the API identifier in `audience`; without that parameter the token comes back opaque.
- Before trusting an access token, the API checks its RS256 signature against the tenant's JWKS, that `iss` is the tenant URL ending in a slash, that `aud` is the API identifier, and that `exp` has not passed.
- The access token is what an API call carries. No ID token goes to an API or decides an authorization.
- Only server code calls the Management API, using a token that a machine-to-machine application gets through the client credentials grant.
- Login and token customization lives in Actions; no Rule and no Hook is written.
- Refresh tokens come from requesting the `offline_access` scope.
