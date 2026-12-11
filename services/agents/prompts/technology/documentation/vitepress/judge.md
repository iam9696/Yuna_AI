# Technology: VitePress review

Work using VitePress is defective when:
- a dynamically generated VitePress asset URL omits the deployment base for an asset hosted under it.
- page metadata expected to follow navigation is read from a fixed snapshot instead of the reactive useData frontmatter.
- a VitePress paths() route entry lacks params matching the dynamic segment names.
- a VitePress data loader returns a value that cannot be serialized as JSON.
