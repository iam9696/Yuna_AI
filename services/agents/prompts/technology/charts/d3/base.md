# Technology: D3

Constraints for visualizations written with D3 7:
- A listener added with `selection.on` receives the event as its first argument and the bound datum as its second; `d3.event` is not used.
- Elements bound to data are created, updated and removed with `selection.data(…).join(…)`.
- A data join over items that keep an identity between updates passes a key function to `selection.data`.
- Positions and sizes come from d3 scales whose domain is taken from the data and whose range is the drawing area; no pixel value is computed by hand from a datum.
- D3 and a component framework never both write the same DOM nodes: D3 computes while the framework renders, or D3 owns a node the framework leaves empty.
