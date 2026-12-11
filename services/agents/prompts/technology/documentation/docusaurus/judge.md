# Technology: Docusaurus review

Work using Docusaurus is defective when:
- two documents share an effective document ID in the same Docusaurus plugin instance and version.
- Docusaurus server rendering executes an operation requiring browser-only APIs.
- literal prose braces or angle brackets are interpreted as MDX expressions or JSX.
- a JavaScript-rendered static asset reference ignores the Docusaurus deployment base URL.
