# Technology: Biome review

A Biome setup is defective when:
- the configuration is not a single `biome.json` or `biome.jsonc` at the project root;
- `biome check` reports an error on the code, or CI runs a Biome command that writes files instead of `biome ci`;
- the configuration selects files with `include` or `ignore` instead of `files.includes`;
- a `biome-ignore` comment names no rule or gives no reason after the colon;
- Prettier or ESLint runs on files that Biome covers.
