# Technology: Keycloak review

Code that authenticates against Keycloak is defective when:
- an issuer or endpoint URL carries the `/auth` prefix or does not hang from `/realms/<realm>`;
- it integrates through `keycloak-connect` or a Keycloak Java adapter instead of a standard OpenID Connect library;
- an authorization decision reads its roles from somewhere other than `realm_access.roles` or `resource_access.<client-id>.roles` of the validated access token;
- a resource server accepts a token without its client id in `aud`, or the realm declares no audience mapper or client scope that adds it;
- the Admin REST API is called from code served to the browser, or with a token that is not a client credentials token of a service account;
- the realm, clients or roles the work needs exist only as manual steps, outside a realm export file imported with `--import-realm`.
