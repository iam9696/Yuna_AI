# Technology: Docusaurus

Constraints for work using Docusaurus:
- Give each Docusaurus document a distinct effective document ID within its documentation plugin instance and version.
- Access browser-only APIs in Docusaurus client effects or BrowserOnly content rather than during server rendering.
- Escape literal braces and angle brackets in Docusaurus MDX prose when they would otherwise be parsed as expressions or JSX.
- Resolve Docusaurus static asset URLs through useBaseUrl or an equivalent base-URL-aware mechanism for JavaScript-rendered asset references.
