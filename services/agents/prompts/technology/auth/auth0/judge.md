# Technology: Auth0 review

Code that authenticates through Auth0 is defective when:
- a request for an access token meant for an API omits the API identifier as `audience`;
- the API accepts an access token without verifying its signature with the tenant's JWKS, or without checking `iss`, `aud` or `exp`;
- an ID token is sent to an API or used to authorize a request;
- the Management API is called from code served to the browser, or with a token that is not from the client credentials grant of a machine-to-machine application;
- login or token customization is written as a Rule or a Hook instead of an Action;
- it expects a refresh token without requesting the `offline_access` scope.
