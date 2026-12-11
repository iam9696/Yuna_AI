# Technology: VitePress

Constraints for work using VitePress:
- Apply withBase to dynamically constructed VitePress asset URLs that belong under the deployment base.
- Use the reactive frontmatter exposed by VitePress useData for page metadata that must follow navigation.
- Supply matching dynamic segment keys in each params object emitted by the VitePress paths() route loader.
- Keep VitePress load() results serializable as JSON for data-loader transfer.
