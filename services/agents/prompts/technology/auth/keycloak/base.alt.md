# Technology: Keycloak

Constraints for code that signs users in with Keycloak:
- Issuer and endpoints hang from `https://<host>/realms/<realm>`; no URL carries the `/auth` prefix.
- The integration uses a standard OpenID Connect library set up from the realm's discovery document, never `keycloak-connect` or the Keycloak Java adapters.
- Roles come from the validated access token: realm roles from `realm_access.roles`, client roles from `resource_access.<client-id>.roles`.
- No resource server accepts a token whose `aud` lacks its client id, and an audience mapper, or a client scope carrying one, is what adds it in the realm.
- Calls to the Admin REST API (`/admin/realms/<realm>`) come only from server code and use a client credentials token of a client with a service account.
- A realm export file, imported at startup with `--import-realm`, declares the realm with its clients and roles.
