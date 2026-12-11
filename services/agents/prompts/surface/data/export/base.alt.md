# Surface: Export

A file built from the system's data for the requester to carry elsewhere.

Responsibilities:
- In a delimited text export, any field holding the delimiter, a double quote or a line break goes inside double quotes, with every double quote within it written twice.
- The export states the character encoding it uses.
- A cell whose value starts with `=`, `+`, `-`, `@`, a tab or a carriage return gets a single quote in front of it.
- Dates and times follow ISO 8601, and times include their UTC offset.
- A large export is built piece by piece or apart from the request, never with the full result held in memory at once.

Boundary:
- The export holds only the records and fields the requester is allowed to read, with the same filters as the view it was taken from.
