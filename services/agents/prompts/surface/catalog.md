# Surface: Catalog

The surface that lists what is on offer: products, services, works or entries,
with the means to browse among them.

Responsibilities:
- Present each entry with exactly the fields the source data actually carries.
- Make grouping and ordering reflect how the operator organises the offer, not a
  generic default.
- Behave correctly when the collection is empty, huge, or partially populated.

Boundary:
- Listing is not selling. Quantity selectors, carts and checkout appear only if
  they were explicitly declared in scope.
- It reads the offer; it does not author it. An entry that is not in the source
  data does not exist.
