# Technology: Pandoc review

Work using Pandoc is defective when:
- Pandoc relies on filename-based reader selection for input requiring an otherwise unidentified Markdown dialect.
- citation keys and bibliography data are expected to produce formatted references without Pandoc citeproc processing.
- a Pandoc custom template is expected to apply to fragment output without standalone generation.
- a relative resource is expected to resolve from the input document's directory despite a different effective Pandoc resource path.
