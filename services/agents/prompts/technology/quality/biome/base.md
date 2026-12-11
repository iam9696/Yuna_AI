# Technology: Biome

Constraints for code formatted and linted with Biome 2:
- Biome is configured in a single `biome.json` or `biome.jsonc` at the project root.
- The code passes `biome check` with no errors; CI runs `biome ci`, which reports and writes nothing.
- Files are selected with `files.includes`, excluding with patterns that start with `!`; the Biome 1 keys `include` and `ignore` are not used.
- A suppression comment names the rule it silences, `biome-ignore lint/<group>/<rule>`, and gives its reason after the colon.
- Biome alone formats and lints the files it covers: Prettier and ESLint do not run on those files.
