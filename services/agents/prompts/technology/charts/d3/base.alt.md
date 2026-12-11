# Technology: D3

Constraints for visualizations built with D3 7:
- `selection.on` listeners take the event as their first parameter and the bound datum as their second; nothing reads `d3.event`.
- `selection.data(…).join(…)` creates, updates and removes the elements bound to data.
- When the items keep their identity across updates, `selection.data` gets a key function.
- Every position and size goes through a d3 scale, with the domain drawn from the data and the range set to the drawing area; pixels are never derived from a datum by hand.
- A DOM node has one writer, never both D3 and a component framework: either the framework renders what D3 computes, or D3 owns a node the framework keeps empty.
