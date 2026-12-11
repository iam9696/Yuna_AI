# Engagement: FRAMEWORK UPGRADE

A running project is being moved to a newer major version of a framework or library it already uses.

What this makes true:
- The target version is the one the `DATOS DE LA CORRIDA` block declares. No API of any other version is assumed.
- Existing code changes only where the target version removes, renames or changes what that code uses. Every other line keeps its shape.
- A breaking change is resolved the way the framework's own upgrade guide documents it, with its official codemod where one exists.
- What the target version deprecates but still supports keeps working as it is; the deprecation is recorded.

What is out of scope by construction:
- New features and improvements, including those the target version makes possible. One you notice is recorded for a separate change.
