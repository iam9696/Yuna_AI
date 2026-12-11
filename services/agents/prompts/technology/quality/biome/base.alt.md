# Technology: Biome

Constraints for code that Biome 2 formats and lints:
- One `biome.json` or `biome.jsonc` at the root of the project holds the Biome configuration.
- `biome check` reports no error on the code; in CI the command is `biome ci`, which only reports and changes no file.
- `files.includes` chooses the files, and a pattern starting with `!` leaves files out; `include` and `ignore`, the Biome 1 keys, do not appear.
- Every suppression comment states the rule it turns off as `biome-ignore lint/<group>/<rule>` and writes the reason after the colon.
- The files Biome covers are formatted and linted by Biome only: neither Prettier nor ESLint runs on them.
