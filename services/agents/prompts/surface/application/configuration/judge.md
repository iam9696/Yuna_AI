# Surface: Configuration review

Configuration is defective when:
- a value that changes between environments is fixed in the code;
- the code branches on the name of an environment;
- a required setting is not checked at startup, or its absence lets the start go on, or stops it without naming the setting;
- a credential appears in the code, in a committed file or as a default value;
- a value delivered to the client is a secret.
