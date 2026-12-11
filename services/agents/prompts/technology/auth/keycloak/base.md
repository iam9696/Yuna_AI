# Technology: Keycloak

Constraints for code that authenticates against Keycloak:
- The issuer and the endpoints use the realm URL `https://<host>/realms/<realm>`, with no `/auth` prefix.
- Applications integrate through a standard OpenID Connect library configured from the realm's discovery document; `keycloak-connect` and the Keycloak Java adapters are not used.
- Realm roles are read from `realm_access.roles` and client roles from `resource_access.<client-id>.roles` of the validated access token.
- A resource server accepts a token only when its client id is in `aud`; the realm puts it there through an audience mapper or a client scope that carries one.
- The Admin REST API under `/admin/realms/<realm>` is called only from server code, with a token from the client credentials grant of a client with a service account.
- The realm, its clients and its roles are declared in a realm export file imported at startup with `--import-realm`.
