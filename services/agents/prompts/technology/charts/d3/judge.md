# Technology: D3 review

A visualization written with D3 7 is defective when:
- it reads `d3.event`, or a `selection.on` listener treats its first argument as the datum;
- elements bound to data are created, updated or removed outside `selection.data(…).join(…)`;
- a data join over items that keep an identity between updates has no key function;
- a position or size is computed by hand from a datum instead of through a scale with its domain from the data and its range from the drawing area;
- D3 and a component framework both write the same DOM nodes.
