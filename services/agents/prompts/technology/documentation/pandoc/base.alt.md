# Technology: Pandoc

Constraints for work using Pandoc:
- Pass an explicit Pandoc reader for Markdown input whose required dialect is not identified by its filename.
- Enable Pandoc citation processing with citeproc for conversion of citation keys and bibliography data into formatted references.
- Generate standalone output for Pandoc conversions that require a custom document template.
- Use Pandoc's effective resource search path for relative resources instead of treating the input document's directory as an implicit base.
