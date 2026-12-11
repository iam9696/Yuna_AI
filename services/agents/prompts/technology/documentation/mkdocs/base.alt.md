# Technology: MkDocs

Constraints for work using MkDocs:
- Interpret each local MkDocs nav document path from docs_dir.
- Address local extra_css files from MkDocs docs_dir, not from the configuration file directory.
- Declare the Python-Markdown extensions that the MkDocs documents use in markdown_extensions.
- Retain search in an explicitly supplied MkDocs plugins list for a site requiring built-in search.
