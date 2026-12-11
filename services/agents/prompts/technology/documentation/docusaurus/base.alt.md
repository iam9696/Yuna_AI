# Technology: Docusaurus

Constraints for work using Docusaurus:
- Keep effective Docusaurus document IDs unique for each documentation plugin instance and version.
- Place Docusaurus browser-only operations in client effects or BrowserOnly rendering instead of server-rendered execution.
- Protect prose braces and angle brackets from MDX expression or JSX parsing in Docusaurus documents.
- Use useBaseUrl or another Docusaurus base-URL-aware resolver for static assets referenced from JavaScript rendering.
