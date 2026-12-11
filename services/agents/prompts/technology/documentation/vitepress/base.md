# Technology: VitePress

Constraints for work using VitePress:
- Resolve dynamically generated VitePress asset URLs with withBase when they refer to assets under the site's deployment base.
- Read VitePress frontmatter through the reactive frontmatter value returned by useData instead of capturing a nonreactive page snapshot.
- Return a params object with the matching dynamic segment names for each route produced by a VitePress paths() loader.
- Return JSON-serializable values from a VitePress data loader's load() function.
