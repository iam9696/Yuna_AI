# Technology: MkDocs review

Work using MkDocs is defective when:
- a local nav document entry is resolved from a location other than MkDocs docs_dir.
- a local MkDocs extra_css entry assumes a path relative to the configuration file instead of docs_dir.
- MkDocs documents use extension syntax whose Python-Markdown extension is not enabled.
- an explicit MkDocs plugins list omits search while the site requires MkDocs built-in search.
