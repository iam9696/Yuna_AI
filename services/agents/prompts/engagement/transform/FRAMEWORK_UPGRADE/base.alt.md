# Engagement: FRAMEWORK UPGRADE

A project that already runs is being carried to a newer major version of a framework or library it already depends on.

What this makes true:
- The version you upgrade to is the one declared in the `DATOS DE LA CORRIDA` block. You assume no API from any other version.
- Code that exists changes only where the new version drops, renames or alters something that code uses. Every other line keeps the shape it has.
- Each breaking change is handled the way the framework's own upgrade guide describes, using its official codemod when there is one.
- Anything the new version deprecates but still supports goes on working as it is; the deprecation is noted.

What is out of scope by construction:
- New features and improvements, including the ones the new version now allows. One you spot is noted for a change of its own.
