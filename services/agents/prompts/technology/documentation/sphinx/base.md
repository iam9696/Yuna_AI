# Technology: Sphinx

Constraints for work using Sphinx:
- Give explicit Sphinx cross-reference labels unique names across the documentation project.
- Make Python modules referenced by Sphinx autodoc importable in the documentation build environment.
- Address local Sphinx toctree entries by document name relative to the containing document, without the source suffix.
- Configure intersphinx with an inventory for external cross references rather than treating an arbitrary external page URL as an inventory.
