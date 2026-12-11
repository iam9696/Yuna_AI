# Capability: Identity Federation review

A federated sign-in is defective when:
- it uses the implicit grant or the resource owner password grant, or the authorization code flow without PKCE;
- the callback does not check the state value against the user's session, or a redirect URI is matched by prefix, pattern or anything other than an exact string;
- an ID token is trusted without validating its signature, issuer, audience, expiry or nonce;
- a SAML assertion is accepted without a verified signature, or with an audience, recipient, validity window or InResponseTo that does not match the request;
- a local account is linked to the federated identity by email address or name instead of by issuer and subject;
- a client secret is present in code or packages served to a browser or a mobile client.
