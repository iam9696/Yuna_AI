# Surface: Empty State

The content a region renders when its collection holds no items.

Responsibilities:
- Say which collection has nothing in it, and whether it has nothing yet or nothing matches the filter or search in effect.
- Give one direct way out, taken from the actions the input declares: create the first item, or clear the filter or the search.
- Show only once loading has ended without error; while a request is pending, or after it fails, the empty state stays hidden.
- After a user action empties the region, announce the empty state as a status message and leave focus where it was.

Boundary:
- Nothing fills the gap with sample, placeholder or demo items. What is not in the data does not exist.
