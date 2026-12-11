# Technology: Pandoc

Constraints for work using Pandoc:
- Select Pandoc's input reader explicitly when the required Markdown dialect cannot be determined from the input filename.
- Run Pandoc's citeproc processor when citation keys and bibliography data must become formatted citations and references.
- Use Pandoc standalone output when a custom document template must be applied.
- Resolve Pandoc relative resource lookups from its effective resource path rather than assuming they are relative to the input document.
