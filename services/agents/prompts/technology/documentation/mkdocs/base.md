# Technology: MkDocs

Constraints for work using MkDocs:
- Resolve local document entries in MkDocs nav relative to docs_dir.
- Resolve local MkDocs extra_css entries relative to docs_dir rather than the configuration file's directory.
- Enable the Python-Markdown extensions required by MkDocs document syntax through markdown_extensions.
- Include the search plugin in an explicit MkDocs plugins list when MkDocs built-in search is required.
