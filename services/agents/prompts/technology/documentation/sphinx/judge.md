# Technology: Sphinx review

Work using Sphinx is defective when:
- two explicit Sphinx cross-reference labels use the same name in the documentation project.
- Sphinx autodoc targets a Python module that cannot be imported in the documentation build environment.
- a local Sphinx toctree entry uses a source filename or resolves from the wrong containing document.
- intersphinx external object resolution points to an ordinary page instead of a usable inventory.
