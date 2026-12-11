# Surface: Configuration

The region that takes the settings which differ from one environment to another and passes them to the rest of the application.

Responsibilities:
- What varies between environments (endpoints, credentials, switches) comes from the environment and is never fixed in the code.
- Settings are separate values; no code path checks which environment it runs in by its name.
- At startup each required setting is checked once; when one is absent or malformed, the start halts and names it.

Boundary:
- Credentials appear nowhere in the code, in committed files or in default values.
- Only the server reads secrets; nothing sent to the client holds one.
