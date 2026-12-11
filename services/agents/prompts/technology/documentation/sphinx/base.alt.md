# Technology: Sphinx

Constraints for work using Sphinx:
- Keep explicit Sphinx reference labels distinct throughout the documentation project.
- Provide the modules targeted by autodoc as importable Python modules during the Sphinx build.
- Use source-suffix-free document names relative to the current document for local Sphinx toctree entries.
- Supply an intersphinx inventory for external object references instead of substituting an ordinary page URL.
